-- name: CreatePaymentMethod :one
INSERT INTO user_payment_method (user_id, holder_name, card_number, ccv, expiration_date, is_default)
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING *;

-- name: GetPaymentMethodById :one
SELECT * FROM user_payment_method
WHERE id = $1
LIMIT 1;

-- name: ListPaymentMethodsByUser :many
SELECT * FROM user_payment_method
WHERE user_id = $1
ORDER BY is_default DESC, id
LIMIT $2
OFFSET $3;

-- name: UpdatePaymentMethod :one
UPDATE user_payment_method
SET holder_name = $2, card_number = $3, ccv = $4, expiration_date = $5, is_default = $6
WHERE id = $1
RETURNING *;

-- name: SetDefaultPaymentMethod :exec
UPDATE user_payment_method
SET is_default = $1
WHERE user_id = $2;

-- name: DeletePaymentMethod :exec
DELETE FROM user_payment_method
WHERE id = $1;
