package api

import (
	"database/sql"
	db "ecommerce-backend/db/sqlc"
	"errors"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/lib/pq"
)

func (server *Server) createShoppingCart(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	cart, err := server.store.CreateShoppingCart(ctx, user.ID)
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

	ctx.JSON(http.StatusOK, cart)
}

type getShoppingCartRequest struct {
	ID int64 `uri:"id" binding:"required,min=1"`
}

func (server *Server) getShoppingCart(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req getShoppingCartRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	cart, err := server.store.GetShoppingCart(ctx, req.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if cart.UserID != user.ID && !user.IsAdmin {
		err := errors.New("account doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, cart)
}

type listShoppingCartsRequest struct {
	PageID   int32 `form:"page_id" binding:"required,min=1"`
	PageSize int32 `form:"page_size" binding:"required,min=1,max=50"`
}

func (server *Server) listShoppingCarts(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req listShoppingCartsRequest
	if err := ctx.ShouldBindQuery(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.ListAllShoppingCartsParams{
		Limit:  req.PageSize,
		Offset: (req.PageID - 1) * req.PageSize,
	}

	carts, err := server.store.ListAllShoppingCarts(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, carts)
}

type updateShoppingCartRequest struct {
	UserID int64 `json:"user_id" binding:"required,min=1"`
}

func (server *Server) updateShoppingCart(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var uri getShoppingCartRequest
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	var req updateShoppingCartRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.UpdateShoppingCartParams{
		ID:     uri.ID,
		UserID: req.UserID,
	}

	cart, err := server.store.UpdateShoppingCart(ctx, arg)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, cart)
}

func (server *Server) deleteShoppingCart(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req getShoppingCartRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	cart, err := server.store.GetShoppingCart(ctx, req.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if cart.UserID != user.ID && !user.IsAdmin {
		err := errors.New("account doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	if err := server.store.DeleteShoppingCart(ctx, req.ID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "shopping cart deleted"})
}
