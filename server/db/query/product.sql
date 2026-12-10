-- name: CreateProduct :one
INSERT INTO product (category_id, name, description, price, product_image, available)
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING *;

-- name: GetProductById :one
SELECT * FROM product
WHERE id = $1
LIMIT 1;

-- name: ListAllProducts :many
SELECT * FROM product
ORDER BY id
LIMIT $1
OFFSET $2;

-- name: ListProductsByCategory :many
SELECT * FROM product
WHERE category_id = $1
ORDER BY id
LIMIT $2
OFFSET $3;

-- name: UpdateProduct :one
UPDATE product
SET category_id = $2, name = $3, description = $4, price = $5, product_image = $6, available = $7
WHERE id = $1
RETURNING *;

-- name: DeleteProduct :exec
DELETE FROM product
WHERE id = $1;
