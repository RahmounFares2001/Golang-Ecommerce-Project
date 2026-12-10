-- name: CreateCouponCategory :exec
INSERT INTO coupon_category (
  coupon_id,
  category_id
) VALUES (
  $1, $2
);

-- name: GetCouponCategories :many
SELECT * FROM coupon_category
WHERE coupon_id = $1;

-- name: GetCategoryCoupons :many
SELECT * FROM coupon_category
WHERE category_id = $1;

-- name: ListCouponCategories :many
SELECT * FROM coupon_category
ORDER BY coupon_id, category_id
LIMIT $1
OFFSET $2;

-- name: DeleteCouponCategory :exec
DELETE FROM coupon_category
WHERE coupon_id = $1 AND category_id = $2;

-- name: DeleteCouponCategoriesByCoupon :exec
DELETE FROM coupon_category
WHERE coupon_id = $1;

-- name: DeleteCouponCategoriesByCategory :exec
DELETE FROM coupon_category
WHERE category_id = $1;
