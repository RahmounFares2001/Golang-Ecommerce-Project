package api

import (
	"database/sql"
	db "ecommerce-backend/db/sqlc"
	"errors"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/lib/pq"
)

type createOrderLineRequest struct {
	PaymentItemID int64  `json:"payment_item_id" binding:"required,min=1"`
	OrderID       int64  `json:"order_id" binding:"required,min=1"`
	Quantity      int64  `json:"quantity" binding:"required,min=1"`
	Price         string `json:"price" binding:"required"`
}

func (server *Server) createOrderLine(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req createOrderLineRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	order, err := server.store.GetShopOrder(ctx, req.OrderID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if order.UserID != user.ID && !user.IsAdmin {
		err := errors.New("order doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	arg := db.CreateOrderLineParams{
		PaymentItemID: req.PaymentItemID,
		OrderID:       req.OrderID,
		Quantity:      req.Quantity,
		Price:         req.Price,
	}

	orderLine, err := server.store.CreateOrderLine(ctx, arg)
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

	ctx.JSON(http.StatusOK, orderLine)
}

type getOrderLineRequest struct {
	ID int64 `uri:"id" binding:"required,min=1"`
}

func (server *Server) getOrderLine(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req getOrderLineRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	orderLine, err := server.store.GetOrderLine(ctx, req.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	order, err := server.store.GetShopOrder(ctx, orderLine.OrderID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if order.UserID != user.ID && !user.IsAdmin {
		err := errors.New("order line doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, orderLine)
}

type listOrderLinesByOrderUri struct {
	OrderID int64 `uri:"order_id" binding:"required,min=1"`
}

type listOrderLinesRequest struct {
	PageID   int32 `form:"page_id" binding:"required,min=1"`
	PageSize int32 `form:"page_size" binding:"required,min=1,max=50"`
}

func (server *Server) listOrderLinesByOrder(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var uri listOrderLinesByOrderUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	var req listOrderLinesRequest
	if err := ctx.ShouldBindQuery(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	order, err := server.store.GetShopOrder(ctx, uri.OrderID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if order.UserID != user.ID && !user.IsAdmin {
		err := errors.New("order doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	arg := db.ListOrderLinesByOrderIDParams{
		OrderID: uri.OrderID,
		Limit:   req.PageSize,
		Offset:  (req.PageID - 1) * req.PageSize,
	}

	lines, err := server.store.ListOrderLinesByOrderID(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, lines)
}

type updateOrderLineRequest struct {
	PaymentItemID *int64  `json:"payment_item_id"`
	OrderID       *int64  `json:"order_id"`
	Quantity      *int64  `json:"quantity"`
	Price         *string `json:"price"`
}

func (server *Server) updateOrderLine(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var uri getOrderLineRequest
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	var req updateOrderLineRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	existing, err := server.store.GetOrderLine(ctx, uri.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	arg := db.UpdateOrderLineParams{
		ID:            existing.ID,
		PaymentItemID: existing.PaymentItemID,
		OrderID:       existing.OrderID,
		Quantity:      existing.Quantity,
		Price:         existing.Price,
	}

	if req.PaymentItemID != nil {
		arg.PaymentItemID = *req.PaymentItemID
	}
	if req.OrderID != nil {
		arg.OrderID = *req.OrderID
	}
	if req.Quantity != nil {
		arg.Quantity = *req.Quantity
	}
	if req.Price != nil {
		arg.Price = *req.Price
	}

	updated, err := server.store.UpdateOrderLine(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, updated)
}

func (server *Server) deleteOrderLine(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req getOrderLineRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	if err := server.store.DeleteOrderLine(ctx, req.ID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "order line deleted"})
}
