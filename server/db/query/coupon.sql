-- name: CreateCoupon :one
INSERT INTO coupon (
  value,
  discount_rate,
  start_date,
  end_date
) VALUES (
  $1, $2, $3, $4
) RETURNING *;

-- name: GetCoupon :one
SELECT * FROM coupon
WHERE id = $1 LIMIT 1;

-- name: ListCoupons :many
SELECT * FROM coupon
ORDER BY id
LIMIT $1
OFFSET $2;

-- name: UpdateCoupon :one
UPDATE coupon
SET value = $2, 
    discount_rate = $3, 
    start_date = $4, 
    end_date = $5
WHERE id = $1
RETURNING *;

-- name: DeleteCoupon :exec
DELETE FROM coupon
WHERE id = $1;

-- name: ListActiveCoupons :many
SELECT * FROM coupon
WHERE start_date <= now() AND end_date >= now()
ORDER BY id
LIMIT $1
OFFSET $2;
