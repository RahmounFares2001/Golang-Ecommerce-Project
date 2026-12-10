-- name: CreateShopOrder :one
INSERT INTO shop_order (
  user_id,
  payment_method_id,
  order_status_id,
  shipping_address_id,
  shipping_method_id
) VALUES (
  $1, $2, $3, $4, $5
) RETURNING *;

-- name: GetShopOrder :one
SELECT * FROM shop_order
WHERE id = $1 LIMIT 1;

-- name: ListShopOrdersByUserId :many
SELECT * FROM shop_order
WHERE user_id = $1
ORDER BY id
LIMIT $2
OFFSET $3;

-- name: UpdateShopOrderStatus :one
UPDATE shop_order
SET order_status_id = $2
WHERE id = $1
RETURNING *;

-- name: DeleteShopOrder :exec
DELETE FROM shop_order
WHERE id = $1;

-- name: UpdateShopOrderShipping :one
UPDATE shop_order
SET shipping_address_id = $2, shipping_method_id = $3
WHERE id = $1
RETURNING *;

-- name: ListAllShopOrders :many
SELECT * FROM shop_order
ORDER BY id
LIMIT $1
OFFSET $2;
