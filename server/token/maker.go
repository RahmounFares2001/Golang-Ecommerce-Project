package token

import "time"

// manage tokens
type Maker interface {
	// create token
	CreateToken(email string, duration time.Duration) (string, *Payload, error)

	// check if token valid
	VerifyToken(token string) (*Payload, error)
}
