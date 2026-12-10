package api

import (
	"database/sql"
	db "ecommerce-backend/db/sqlc"
	"errors"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/lib/pq"
)

type createUserReviewRequest struct {
	OrderedProductID int64  `json:"ordered_product_id" binding:"required,min=1"`
	RatingValue      int64  `json:"rating_value" binding:"required,min=1,max=5"`
	Comment          string `json:"comment" binding:"required"`
}

func (server *Server) createUserReview(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req createUserReviewRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.CreateUserReviewParams{
		UserID:           user.ID,
		OrderedProductID: req.OrderedProductID,
		RatingValue:      req.RatingValue,
		Comment:          req.Comment,
	}

	review, err := server.store.CreateUserReview(ctx, arg)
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

	ctx.JSON(http.StatusOK, review)
}

type getUserReviewRequest struct {
	ID int64 `uri:"id" binding:"required,min=1"`
}

func (server *Server) getUserReview(ctx *gin.Context) {
	var req getUserReviewRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	review, err := server.store.GetUserReview(ctx, req.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, review)
}

type listUserReviewsRequest struct {
	PageID   int32 `form:"page_id" binding:"required,min=1"`
	PageSize int32 `form:"page_size" binding:"required,min=1,max=50"`
}

func (server *Server) listMyReviews(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req listUserReviewsRequest
	if err := ctx.ShouldBindQuery(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.ListUserReviewsByUserIDParams{
		UserID: user.ID,
		Limit:  req.PageSize,
		Offset: (req.PageID - 1) * req.PageSize,
	}

	reviews, err := server.store.ListUserReviewsByUserID(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, reviews)
}

type listProductReviewsUri struct {
	ProductID int64 `uri:"product_id" binding:"required,min=1"`
}

func (server *Server) listReviewsByProduct(ctx *gin.Context) {
	var uri listProductReviewsUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	var req listUserReviewsRequest
	if err := ctx.ShouldBindQuery(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.ListUserReviewsByProductIDParams{
		OrderedProductID: uri.ProductID,
		Limit:            req.PageSize,
		Offset:           (req.PageID - 1) * req.PageSize,
	}

	reviews, err := server.store.ListUserReviewsByProductID(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, reviews)
}

type updateUserReviewRequest struct {
	RatingValue *int64  `json:"rating_value" binding:"omitempty,min=1,max=5"`
	Comment     *string `json:"comment"`
}

func (server *Server) updateUserReview(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var uri getUserReviewRequest
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	var req updateUserReviewRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	existing, err := server.store.GetUserReview(ctx, uri.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if existing.UserID != user.ID && !user.IsAdmin {
		err := errors.New("review doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	arg := db.UpdateUserReviewParams{
		ID:          existing.ID,
		RatingValue: existing.RatingValue,
		Comment:     existing.Comment,
	}

	if req.RatingValue != nil {
		arg.RatingValue = *req.RatingValue
	}
	if req.Comment != nil {
		arg.Comment = *req.Comment
	}

	updated, err := server.store.UpdateUserReview(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, updated)
}

func (server *Server) deleteUserReview(ctx *gin.Context) {
	user, ok := server.getAuthUser(ctx)
	if !ok {
		return
	}

	var req getUserReviewRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	existing, err := server.store.GetUserReview(ctx, req.ID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	if existing.UserID != user.ID && !user.IsAdmin {
		err := errors.New("review doesn't belong to the authenticated user")
		ctx.JSON(http.StatusUnauthorized, errorResponse(err))
		return
	}

	if err := server.store.DeleteUserReview(ctx, req.ID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "review deleted"})
}
