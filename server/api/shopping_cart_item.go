package api

import (
	"database/sql"
	db "ecommerce-backend/db/sqlc"
	"errors"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/lib/pq"
)

type createShoppingCartItemRequest struct {
	CartID        int64 `json:"cart_id" binding:"required,min=1"`
	ProductItemID int64 `json:"product_item_id" binding:"required,min=1"`
	Quantity      int64 `json:"quantity" binding:"required,min=1"`
}

func (server *Server) createShoppingCartItem(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req createShoppingCartItemRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	cart, err := server.store.GetShoppingCart(ctx, req.CartID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if cart.UserID != user.ID && !user.IsAdmin {
		err := errors.New("cart doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	arg := db.CreateShoppingCartItemParams{
		CartID:        req.CartID,
		ProductItemID: req.ProductItemID,
		Quantity:      req.Quantity,
	}

	item, err := server.store.CreateShoppingCartItem(ctx, arg)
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

type getShoppingCartItemRequest struct {
	ID int64 `uri:"id" binding:"required,min=1"`
}

func (server *Server) getShoppingCartItem(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req getShoppingCartItemRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	item, err := server.store.GetShoppingCartItem(ctx, req.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	cart, err := server.store.GetShoppingCart(ctx, item.CartID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if cart.UserID != user.ID && !user.IsAdmin {
		err := errors.New("cart item doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, item)
}

type listShoppingCartItemsRequest struct {
	PageID   int32 `form:"page_id" binding:"required,min=1"`
	PageSize int32 `form:"page_size" binding:"required,min=1,max=50"`
}

func (server *Server) listShoppingCartItems(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req listShoppingCartItemsRequest
	if err := ctx.ShouldBindQuery(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.ListAllShoppingCartItemsParams{
		Limit:  req.PageSize,
		Offset: (req.PageID - 1) * req.PageSize,
	}

	items, err := server.store.ListAllShoppingCartItems(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, items)
}

type updateShoppingCartItemRequest struct {
	Quantity int64 `json:"quantity" binding:"required,min=1"`
}

func (server *Server) updateShoppingCartItem(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var uri getShoppingCartItemRequest
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	var req updateShoppingCartItemRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	existing, err := server.store.GetShoppingCartItem(ctx, uri.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	cart, err := server.store.GetShoppingCart(ctx, existing.CartID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if cart.UserID != user.ID && !user.IsAdmin {
		err := errors.New("cart item doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	arg := db.UpdateShoppingCartItemParams{
		ID:       uri.ID,
		Quantity: req.Quantity,
	}

	updated, err := server.store.UpdateShoppingCartItem(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, updated)
}

func (server *Server) deleteShoppingCartItem(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req getShoppingCartItemRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	existing, err := server.store.GetShoppingCartItem(ctx, req.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	cart, err := server.store.GetShoppingCart(ctx, existing.CartID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if cart.UserID != user.ID && !user.IsAdmin {
		err := errors.New("cart item doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	if err := server.store.DeleteShoppingCartItem(ctx, req.ID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "shopping cart item deleted"})
}
