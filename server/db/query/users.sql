-- name: CreateUser :one
INSERT INTO users (
  email_address,
  username,
  hashed_password,
  phone_number,
  is_admin
) VALUES (
  $1, $2, $3, $4, $5
) RETURNING *;

-- name: GetUser :one
SELECT * FROM users
WHERE email_address = $1 LIMIT 1;

-- name: ListUsers :many
SELECT * FROM users
WHERE is_admin = false
ORDER BY id
LIMIT $1
OFFSET $2;

-- name: UpdateUser :one
UPDATE users
SET email_address = $2, username = $3, phone_number = $4
WHERE id = $1
RETURNING *;

-- name: AddUserEmail :one
UPDATE users
SET email_address = sqlc.arg(email)
WHERE id = sqlc.arg(id)
RETURNING *;

-- name: DeleteUser :exec
DELETE FROM users WHERE id = $1;