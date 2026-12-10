package api

import (
	db "ecommerce-backend/db/sqlc"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/lib/pq"
)

type couponCategoryRequest struct {
	CouponID   int64 `json:"coupon_id" binding:"required,min=1"`
	CategoryID int64 `json:"category_id" binding:"required,min=1"`
}

func (server *Server) createCouponCategory(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req couponCategoryRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.CreateCouponCategoryParams{
		CouponID:   req.CouponID,
		CategoryID: req.CategoryID,
	}

	if err := server.store.CreateCouponCategory(ctx, arg); err != nil {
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

type couponCategoryByCouponUri struct {
	CouponID int64 `uri:"coupon_id" binding:"required,min=1"`
}

func (server *Server) getCouponCategories(ctx *gin.Context) {
	var uri couponCategoryByCouponUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	categories, err := server.store.GetCouponCategories(ctx, uri.CouponID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, categories)
}

type couponCategoryByCategoryUri struct {
	CategoryID int64 `uri:"category_id" binding:"required,min=1"`
}

func (server *Server) getCategoryCoupons(ctx *gin.Context) {
	var uri couponCategoryByCategoryUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	coupons, err := server.store.GetCategoryCoupons(ctx, uri.CategoryID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, coupons)
}

type listCouponCategoriesRequest struct {
	PageID   int32 `form:"page_id" binding:"required,min=1"`
	PageSize int32 `form:"page_size" binding:"required,min=1,max=50"`
}

func (server *Server) listCouponCategories(ctx *gin.Context) {
	var req listCouponCategoriesRequest
	if err := ctx.ShouldBindQuery(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.ListCouponCategoriesParams{
		Limit:  req.PageSize,
		Offset: (req.PageID - 1) * req.PageSize,
	}

	items, err := server.store.ListCouponCategories(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, items)
}

func (server *Server) deleteCouponCategory(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var req couponCategoryRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.DeleteCouponCategoryParams{
		CouponID:   req.CouponID,
		CategoryID: req.CategoryID,
	}

	if err := server.store.DeleteCouponCategory(ctx, arg); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "coupon category deleted"})
}

func (server *Server) deleteCouponCategoriesByCoupon(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var uri couponCategoryByCouponUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	if err := server.store.DeleteCouponCategoriesByCoupon(ctx, uri.CouponID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "coupon categories deleted"})
}

func (server *Server) deleteCouponCategoriesByCategory(ctx *gin.Context) {
	if _, ok := server.requireAdmin(ctx); !ok {
		return
	}

	var uri couponCategoryByCategoryUri
	if err := ctx.ShouldBindUri(&uri); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	if err := server.store.DeleteCouponCategoriesByCategory(ctx, uri.CategoryID); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "category coupons deleted"})
}
