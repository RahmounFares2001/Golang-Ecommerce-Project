-- name: ListAllShoppingCartItems :many
SELECT * FROM shopping_cart_item
ORDER BY id
LIMIT $1
OFFSET $2;

-- name: GetShoppingCartItem :one
SELECT * FROM shopping_cart_item
WHERE id = $1
LIMIT 1;

-- name: CreateShoppingCartItem :one
INSERT INTO shopping_cart_item (
  cart_id,
  product_item_id,
  quantity
) VALUES (
  $1, $2, $3
) RETURNING *;

-- name: UpdateShoppingCartItem :one
UPDATE shopping_cart_item
SET quantity = $2
WHERE id = $1
RETURNING *;

-- name: DeleteShoppingCartItem :exec
DELETE FROM shopping_cart_item
WHERE id = $1;
