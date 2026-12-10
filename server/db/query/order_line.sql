-- name: CreateOrderLine :one
INSERT INTO order_line (
  payment_item_id,
  order_id,
  quantity,
  price
) VALUES (
  $1, $2, $3, $4
) RETURNING *;

-- name: GetOrderLine :one
SELECT * FROM order_line
WHERE id = $1 LIMIT 1;

-- name: ListOrderLinesByOrderID :many
SELECT * FROM order_line
WHERE order_id = $1
ORDER BY id
LIMIT $2
OFFSET $3;

-- name: UpdateOrderLine :one
UPDATE order_line
SET payment_item_id = $2, 
    order_id = $3, 
    quantity = $4, 
    price = $5
WHERE id = $1
RETURNING *;

-- name: DeleteOrderLine :exec
DELETE FROM order_line
WHERE id = $1;
