package api

import (
	"database/sql"
	db "ecommerce-backend/db/sqlc"
	"net/http"

	"github.com/gin-gonic/gin"
)

type createShippingMethodRequest struct {
	Name  string `json:"name" binding:"required,oneof=free local vip"`
	Price string `json:"price" binding:"required"`
}

func (server *Server) createShippingMethod(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req createShippingMethodRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.CreateShippingMethodParams{
		Name:  req.Name,
		Price: req.Price,
	}

	method, err := server.store.CreateShippingMethod(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, method)
}

type getShippingMethodRequest struct {
	ID int64 `uri:"id" binding:"required,min=1"`
}

func (server *Server) getShippingMethod(ctx *gin.Context) {
	var req getShippingMethodRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	method, err := server.store.GetShippingMethod(ctx, req.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, method)
}

type listShippingMethodsRequest struct {
	PageID   int32 `form:"page_id" binding:"required,min=1"`
	PageSize int32 `form:"page_size" binding:"required,min=1,max=50"`
}

func (server *Server) listShippingMethods(ctx *gin.Context) {
	var req listShippingMethodsRequest
	if err := ctx.ShouldBindQuery(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.ListShippingMethodsParams{
		Limit:  req.PageSize,
		Offset: (req.PageID - 1) * req.PageSize,
	}

	methods, err := server.store.ListShippingMethods(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, methods)
}

type updateShippingMethodRequest struct {
	Name  *string `json:"name" binding:"omitempty,oneof=free local vip"`
	Price *string `json:"price"`
}

func (server *Server) updateShippingMethod(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var uri getShippingMethodRequest
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	var req updateShippingMethodRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	existing, err := server.store.GetShippingMethod(ctx, uri.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	arg := db.UpdateShippingMethodParams{
		ID:    existing.ID,
		Name:  existing.Name,
		Price: existing.Price,
	}

	if req.Name != nil {
		arg.Name = *req.Name
	}
	if req.Price != nil {
		arg.Price = *req.Price
	}

	updated, err := server.store.UpdateShippingMethod(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, updated)
}

func (server *Server) deleteShippingMethod(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req getShippingMethodRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	if err := server.store.DeleteShippingMethod(ctx, req.ID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "shipping method deleted"})
}
