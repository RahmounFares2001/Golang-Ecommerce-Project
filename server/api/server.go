package api

import (
	db "ecommerce-backend/db/sqlc"
	"ecommerce-backend/token"
	"ecommerce-backend/util"
	"fmt"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

type Server struct {
	config util.Config
	store  *db.Store
	token  token.Maker
	router *gin.Engine
}

// http server + setup routing
func NewServer(config util.Config, store *db.Store) (*Server, error) {
	// new paseto maker
	tokenMaker, err := token.NewPasetoMaker(config.TokenSymmetricKey)
	if err != nil {
		return nil, fmt.Errorf("cannot create token maker %w", err)
	}

	server := &Server{
		config: config,
		store:  store,
		token:  tokenMaker,
	}

	server.setupRouter()

	return server, nil
}

// setup router
func (server *Server) setupRouter() {
	router := gin.Default()

	// CORS configuration
	corsConfig := cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"}, // Allow the frontend URL
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Content-Type", "Authorization"},
		AllowCredentials: true,
	}
	router.Use(cors.New(corsConfig))

	// create user
	router.POST("/users", server.createUser)
	// login
	router.POST("/users/login", server.loginUser)
	router.GET("/users/getUsersList", server.getUsersList)
	// token
	router.POST("/tokens/renew_access", server.renewAccessToken)

	// public catalog & reference routes
	router.GET("/products", server.listProducts)
	router.GET("/products/:id", server.getProduct)
	router.GET("/products/category/:category_id", server.listProductsByCategory)

	router.GET("/product-items", server.listProductItems)
	router.GET("/product-items/:id", server.getProductItem)

	router.GET("/variations", server.listVariations)
	router.GET("/variations/:id", server.getVariation)

	router.GET("/variation-options", server.listVariationOptions)
	router.GET("/variation-options/:id", server.getVariationOption)

	router.GET("/product-configurations", server.listProductConfigurations)
	router.GET("/product-configurations/product/:product_id", server.getProductConfigurations)
	router.GET("/product-configurations/variation/:variation_id", server.getVariationConfigurations)

	router.GET("/shipping-methods", server.listShippingMethods)
	router.GET("/shipping-methods/:id", server.getShippingMethod)

	router.GET("/order-statuses", server.listOrderStatuses)
	router.GET("/order-statuses/:id", server.getOrderStatus)

	router.GET("/reviews/product/:product_id", server.listReviewsByProduct)
	router.GET("/reviews/:id", server.getUserReview)

	router.GET("/coupons/active", server.listActiveCoupons)
	router.GET("/coupons/:id", server.getCoupon)

	router.GET("/coupon-categories", server.listCouponCategories)
	router.GET("/coupon-categories/coupon/:coupon_id", server.getCouponCategories)
	router.GET("/coupon-categories/category/:category_id", server.getCategoryCoupons)

	authRoutes := router.Group("/").Use(authMiddlware(server.token))

	// User
	authRoutes.POST("/users/logout", server.logoutUser)
	authRoutes.GET("/users/getUser", server.getUser)
	authRoutes.POST("/users/updateUser", server.updateUser)
	authRoutes.POST("/users/deleteUser/:id", server.deleteUser)

	// address
	authRoutes.POST("/users/createAddress", server.createAddress)
	authRoutes.POST("/users/updateAddress", server.updateAdress)
	authRoutes.POST("/users/getAddress", server.getAddress)
	authRoutes.POST("/users/deleteAddresss", server.deleteAddress)

	// products (admin)
	authRoutes.POST("/products", server.createProduct)
	authRoutes.PUT("/products/:id", server.updateProduct)
	authRoutes.DELETE("/products/:id", server.deleteProduct)

	// product items (admin)
	authRoutes.POST("/product-items", server.createProductItem)
	authRoutes.PUT("/product-items/:id", server.updateProductItem)
	authRoutes.DELETE("/product-items/:id", server.deleteProductItem)

	// variations (admin)
	authRoutes.POST("/variations", server.createVariation)
	authRoutes.PUT("/variations/:id", server.updateVariation)
	authRoutes.DELETE("/variations/:id", server.deleteVariation)

	// variation options (admin)
	authRoutes.POST("/variation-options", server.createVariationOption)
	authRoutes.PUT("/variation-options/:id", server.updateVariationOption)
	authRoutes.DELETE("/variation-options/:id", server.deleteVariationOption)

	// product configurations (admin)
	authRoutes.POST("/product-configurations", server.createProductConfiguration)
	authRoutes.DELETE("/product-configurations", server.deleteProductConfiguration)
	authRoutes.DELETE("/product-configurations/product/:product_id", server.deleteProductConfigurationsByProduct)
	authRoutes.DELETE("/product-configurations/variation/:variation_id", server.deleteProductConfigurationsByVariation)

	// shopping carts
	authRoutes.POST("/carts", server.createShoppingCart)
	authRoutes.GET("/carts", server.listShoppingCarts)
	authRoutes.GET("/carts/:id", server.getShoppingCart)
	authRoutes.PUT("/carts/:id", server.updateShoppingCart)
	authRoutes.DELETE("/carts/:id", server.deleteShoppingCart)

	// shopping cart items
	authRoutes.POST("/cart-items", server.createShoppingCartItem)
	authRoutes.GET("/cart-items", server.listShoppingCartItems)
	authRoutes.GET("/cart-items/:id", server.getShoppingCartItem)
	authRoutes.PUT("/cart-items/:id", server.updateShoppingCartItem)
	authRoutes.DELETE("/cart-items/:id", server.deleteShoppingCartItem)

	// shop orders
	authRoutes.POST("/orders", server.createShopOrder)
	authRoutes.GET("/orders", server.listMyShopOrders)
	authRoutes.GET("/orders/all", server.listAllShopOrders)
	authRoutes.GET("/orders/:id", server.getShopOrder)
	authRoutes.PUT("/orders/:id/status", server.updateShopOrderStatus)
	authRoutes.PUT("/orders/:id/shipping", server.updateShopOrderShipping)
	authRoutes.DELETE("/orders/:id", server.deleteShopOrder)

	// order lines
	authRoutes.POST("/order-lines", server.createOrderLine)
	authRoutes.GET("/order-lines/:id", server.getOrderLine)
	authRoutes.GET("/order-lines/order/:order_id", server.listOrderLinesByOrder)
	authRoutes.PUT("/order-lines/:id", server.updateOrderLine)
	authRoutes.DELETE("/order-lines/:id", server.deleteOrderLine)

	// order statuses (admin)
	authRoutes.POST("/order-statuses", server.createOrderStatus)
	authRoutes.PUT("/order-statuses/:id", server.updateOrderStatus)
	authRoutes.DELETE("/order-statuses/:id", server.deleteOrderStatus)

	// shipping methods (admin)
	authRoutes.POST("/shipping-methods", server.createShippingMethod)
	authRoutes.PUT("/shipping-methods/:id", server.updateShippingMethod)
	authRoutes.DELETE("/shipping-methods/:id", server.deleteShippingMethod)

	// user reviews
	authRoutes.POST("/reviews", server.createUserReview)
	authRoutes.GET("/reviews/me", server.listMyReviews)
	authRoutes.PUT("/reviews/:id", server.updateUserReview)
	authRoutes.DELETE("/reviews/:id", server.deleteUserReview)

	// coupons (admin)
	authRoutes.GET("/coupons", server.listCoupons)
	authRoutes.POST("/coupons", server.createCoupon)
	authRoutes.PUT("/coupons/:id", server.updateCoupon)
	authRoutes.DELETE("/coupons/:id", server.deleteCoupon)

	// coupon categories (admin)
	authRoutes.POST("/coupon-categories", server.createCouponCategory)
	authRoutes.DELETE("/coupon-categories", server.deleteCouponCategory)
	authRoutes.DELETE("/coupon-categories/coupon/:coupon_id", server.deleteCouponCategoriesByCoupon)
	authRoutes.DELETE("/coupon-categories/category/:category_id", server.deleteCouponCategoriesByCategory)

	server.router = router
}

// run server with specific address
func (server *Server) Start(address string) error {
	return server.router.Run(address)
}

// gin.H : shortcut of map[]string interface{}
func errorResponse(err error) gin.H {
	return gin.H{"error": err.Error()}
}
