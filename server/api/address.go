package api

import (
	"database/sql"
	db "ecommerce-backend/db/sqlc"
	"ecommerce-backend/token"
	"errors"
	"net/http"

	"github.com/gin-gonic/gin"
)

// create address
type createAddressRequest struct {
	UserID        int64  `json:"user_id" binding:"required"`
	Country       string `json:"country"`
	StreetAddress string `json:"street_address"`
	State         string `json:"state"`
	City          string `json:"city"`
	ZipCode       string `json:"zip_code"`
}

func (server *Server) createAddress(ctx *gin.Context) {
	var req createAddressRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	arg := db.CreateAddressParams{
		UserID:        req.UserID,
		Country:       req.Country,
		StreetAddress: req.StreetAddress,
		State:         req.State,
		City:          req.City,
		ZipCode:       req.ZipCode,
	}

	userAddress, err := server.store.CreateAddress(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, userAddress)
}

// get address by user id
type getAddressRequest struct {
	UserID int64 `json:"user_id" binding:"required"`
}

func (server *Server) getAddress(ctx *gin.Context) {
	var req getAddressRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	address, err := server.store.GetAddressByUserId(ctx, req.UserID)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, address)
}

// update address
type updateAddressRequest struct {
	UserID        int64  `json:"user_id" binding:"required"`
	Country       string `json:"country"`
	StreetAddress string `json:"street_address"`
	State         string `json:"state"`
	City          string `json:"city"`
	ZipCode       string `json:"zip_code"`
}

func (server *Server) updateAdress(ctx *gin.Context) {
	var req updateAddressRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	// feilds validation
	if req.Country == "" && req.StreetAddress == "" && req.State == "" &&
		req.City == "" && req.ZipCode == "" {
		err := errors.New("at least one of the address feilds must be provided")
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	authPaload := ctx.MustGet(authorizationPayloadKey).(*token.Payload)

	// update address
	// get address
	user, err := server.store.GetUser(ctx, authPaload.EmailAddress)
	if err != nil {
		if err == sql.ErrNoRows {
			ctx.JSON(http.StatusNotFound, errorResponse(err))
			return
		}
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	arg := db.UpdateUserAddressParams{
		UserID:        user.ID,
		Country:       req.Country,
		StreetAddress: req.StreetAddress,
		State:         req.State,
		City:          req.City,
		ZipCode:       req.ZipCode,
	}

	// update provided fields only
	// check country
	if req.Country != "" {
		arg.Country = req.Country
	}
	// check StreetAddress
	if req.StreetAddress != "" {
		arg.StreetAddress = req.StreetAddress
	}
	// check State
	if req.State != "" {
		arg.State = req.State
	}
	// check City
	if req.City != "" {
		arg.City = req.City
	}
	// check ZipCode
	if req.ZipCode != "" {
		arg.ZipCode = req.ZipCode
	}

	updatedAddress, err := server.store.UpdateUserAddress(ctx, arg)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, updatedAddress)
}

// delete address
type deleteAddressRequest struct {
	UserID int64 `json:"id" binding:"required,min=1"`
}

func (server *Server) deleteAddress(ctx *gin.Context) {
	var req deleteAddressRequest
	if err := ctx.ShouldBindUri(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, errorResponse(err))
		return
	}

	err := server.store.DeleteUser(ctx, req.UserID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, errorResponse(err))
		return
	}

	ctx.JSON(http.StatusOK, "user deleted")
}
