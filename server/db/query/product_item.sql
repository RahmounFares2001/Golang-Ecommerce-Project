-- name: ListAllProductItems :many
SELECT * FROM product_item
ORDER BY id
LIMIT $1
OFFSET $2;

-- name: GetProductItem :one
SELECT * FROM product_item
WHERE id = $1
LIMIT 1;

-- name: CreateProductItem :one
INSERT INTO product_item (
  product_id,
  sku,
  quantity_in_stock,
  price,
  product_image,
  available
) VALUES (
  $1, $2, $3, $4, $5, $6
) RETURNING *;

-- name: UpdateProductItem :one
UPDATE product_item
SET
  product_id = $2,
  sku = $3,
  quantity_in_stock = $4,
  price = $5,
  product_image = $6,
  available = $7
WHERE id = $1
RETURNING *;

-- name: DeleteProductItem :exec
DELETE FROM product_item
WHERE id = $1;
