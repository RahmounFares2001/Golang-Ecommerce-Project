package api

import (
	"database/sql"
	db "ecommerce-backend/db/sqlc"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/lib/pq"
)

// create product item
type createProductItemRequest struct {
	ProductID       int64  `json:"product_id" binding:"required,min=1"`
	Sku             string `json:"sku" binding:"required"`
	QuantityInStock int64  `json:"quantity_in_stock" binding:"min=0"`
	Price           string `json:"price" binding:"required"`
	ProductImage    string `json:"product_image"`
	Available       bool   `json:"available"`
}

func (server *Server) createProductItem(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req createProductItemRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.CreateProductItemParams{
		ProductID:       req.ProductID,
		Sku:             req.Sku,
		QuantityInStock: req.QuantityInStock,
		Price:           req.Price,
		ProductImage:    sql.NullString{String: req.ProductImage, Valid: req.ProductImage != ""},
		Available:       req.Available,
	}

	item, err := server.store.CreateProductItem(ctx, arg)
	if err != nil {
		if pqErr, ok := err.(*pq.Error); ok {
			switch pqErr.Code.Name() {
			case "foreign_key_violation", "unique_violation":
				ctx.JSON(http.StatusForbidden, errorResponse(err))
				return
			}
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, item)
}

// get product item
type getProductItemRequest struct {
	ID int64 `uri:"id" binding:"required,min=1"`
}

func (server *Server) getProductItem(ctx *gin.Context) {
	var req getProductItemRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	item, err := server.store.GetProductItem(ctx, req.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, item)
}

// list all product items
type listProductItemsRequest struct {
	PageID   int32 `form:"page_id" binding:"required,min=1"`
	PageSize int32 `form:"page_size" binding:"required,min=1,max=50"`
}

func (server *Server) listProductItems(ctx *gin.Context) {
	var req listProductItemsRequest
	if err := ctx.ShouldBindQuery(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.ListAllProductItemsParams{
		Limit:  req.PageSize,
		Offset: (req.PageID - 1) * req.PageSize,
	}

	items, err := server.store.ListAllProductItems(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, items)
}

// update product item
type updateProductItemRequest struct {
	ProductID       *int64  `json:"product_id"`
	Sku             *string `json:"sku"`
	QuantityInStock *int64  `json:"quantity_in_stock"`
	Price           *string `json:"price"`
	ProductImage    *string `json:"product_image"`
	Available       *bool   `json:"available"`
}

func (server *Server) updateProductItem(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var uri getProductItemRequest
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	var req updateProductItemRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	existing, err := server.store.GetProductItem(ctx, uri.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	arg := db.UpdateProductItemParams{
		ID:              existing.ID,
		ProductID:       existing.ProductID,
		Sku:             existing.Sku,
		QuantityInStock: existing.QuantityInStock,
		Price:           existing.Price,
		ProductImage:    existing.ProductImage,
		Available:       existing.Available,
	}

	if req.ProductID != nil {
		arg.ProductID = *req.ProductID
	}
	if req.Sku != nil {
		arg.Sku = *req.Sku
	}
	if req.QuantityInStock != nil {
		arg.QuantityInStock = *req.QuantityInStock
	}
	if req.Price != nil {
		arg.Price = *req.Price
	}
	if req.ProductImage != nil {
		arg.ProductImage = sql.NullString{String: *req.ProductImage, Valid: *req.ProductImage != ""}
	}
	if req.Available != nil {
		arg.Available = *req.Available
	}

	updated, err := server.store.UpdateProductItem(ctx, arg)
	if err != nil {
		if pqErr, ok := err.(*pq.Error); ok {
			switch pqErr.Code.Name() {
			case "foreign_key_violation":
				ctx.JSON(http.StatusForbidden, errorResponse(err))
				return
			}
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, updated)
}

// delete product item
func (server *Server) deleteProductItem(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req getProductItemRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	if err := server.store.DeleteProductItem(ctx, req.ID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "product item deleted"})
}
