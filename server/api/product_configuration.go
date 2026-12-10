package api

import (
	db "ecommerce-backend/db/sqlc"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/lib/pq"
)

type productConfigurationRequest struct {
	ProductID   int64 `json:"product_id" binding:"required,min=1"`
	VariationID int64 `json:"variation_id" binding:"required,min=1"`
}

func (server *Server) createProductConfiguration(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req productConfigurationRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.CreateProductConfigurationParams{
		ProductID:   req.ProductID,
		VariationID: req.VariationID,
	}

	if err := server.store.CreateProductConfiguration(ctx, arg); err != nil {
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

	ctx.JSON(http.StatusOK, arg)
}

type productConfigurationByProductUri struct {
	ProductID int64 `uri:"product_id" binding:"required,min=1"`
}

func (server *Server) getProductConfigurations(ctx *gin.Context) {
	var uri productConfigurationByProductUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	configs, err := server.store.GetProductConfigurations(ctx, uri.ProductID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, configs)
}

type productConfigurationByVariationUri struct {
	VariationID int64 `uri:"variation_id" binding:"required,min=1"`
}

func (server *Server) getVariationConfigurations(ctx *gin.Context) {
	var uri productConfigurationByVariationUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	configs, err := server.store.GetVariationConfigurations(ctx, uri.VariationID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, configs)
}

type listProductConfigurationsRequest struct {
	PageID   int32 `form:"page_id" binding:"required,min=1"`
	PageSize int32 `form:"page_size" binding:"required,min=1,max=50"`
}

func (server *Server) listProductConfigurations(ctx *gin.Context) {
	var req listProductConfigurationsRequest
	if err := ctx.ShouldBindQuery(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.ListProductConfigurationsParams{
		Limit:  req.PageSize,
		Offset: (req.PageID - 1) * req.PageSize,
	}

	configs, err := server.store.ListProductConfigurations(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, configs)
}

func (server *Server) deleteProductConfiguration(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req productConfigurationRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.DeleteProductConfigurationParams{
		ProductID:   req.ProductID,
		VariationID: req.VariationID,
	}

	if err := server.store.DeleteProductConfiguration(ctx, arg); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "product configuration deleted"})
}

func (server *Server) deleteProductConfigurationsByProduct(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var uri productConfigurationByProductUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	if err := server.store.DeleteProductConfigurationsByProduct(ctx, uri.ProductID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "product configurations deleted"})
}

func (server *Server) deleteProductConfigurationsByVariation(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var uri productConfigurationByVariationUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	if err := server.store.DeleteProductConfigurationsByVariation(ctx, uri.VariationID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "variation configurations deleted"})
}
