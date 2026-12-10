package token

import (
	"errors"
	"time"

	"github.com/google/uuid"
)

// defferent types of err
var (
	ErrorExpiredToken = errors.New("token has expired")
	ErrorInvalidToken = errors.New("token is invalid")
)

type Payload struct {
	ID           uuid.UUID `json:"id"`
	EmailAddress string    `json:"email_adsress"`
	IssuedAt     time.Time `json:"issued_at"`
	ExpiredAt    time.Time `json:"expired_at"`
}

// create new token payload to specific email and duration
func NewPayload(email string, duration time.Duration) (*Payload, error) {
	tokenId, err := uuid.NewRandom()
	if err != nil {
		return nil, err
	}

	payload := &Payload{
		ID:           tokenId,
		EmailAddress: email,
		IssuedAt:     time.Now(),
		ExpiredAt:    time.Now().Add(duration),
	}

	return payload, err
}

// check if token payload is valid
func (payload *Payload) Valid() error {
	if time.Now().After(payload.ExpiredAt) {
		return ErrorExpiredToken
	}
	return nil
}
