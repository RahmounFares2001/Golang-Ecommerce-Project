-- name: CreateAddress :one
INSERT INTO address (user_id, country, street_address, state, city, zip_code)
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING *;

-- name: GetAddressByUserId :one
SELECT * FROM address
WHERE user_id = $1
LIMIT 1;

-- name: UpdateUserAddress :one
UPDATE address
SET country = $2, street_address = $3, state = $4, city = $5, zip_code = $6
WHERE user_id = $1
RETURNING *;

-- name: DeleteUserAddress :exec
DELETE FROM address
WHERE user_id = $1;
