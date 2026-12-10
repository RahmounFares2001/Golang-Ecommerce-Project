-- name: CreateUserReview :one
INSERT INTO user_review (
  user_id,
  ordered_product_id,
  rating_value,
  comment
) VALUES (
  $1, $2, $3, $4
) RETURNING *;

-- name: GetUserReview :one
SELECT * FROM user_review
WHERE id = $1 LIMIT 1;

-- name: ListUserReviewsByUserID :many
SELECT * FROM user_review
WHERE user_id = $1
ORDER BY id
LIMIT $2
OFFSET $3;

-- name: ListUserReviewsByProductID :many
SELECT * FROM user_review
WHERE ordered_product_id = $1
ORDER BY id
LIMIT $2
OFFSET $3;

-- name: UpdateUserReview :one
UPDATE user_review
SET rating_value = $2, 
    comment = $3
WHERE id = $1
RETURNING *;

-- name: DeleteUserReview :exec
DELETE FROM user_review
WHERE id = $1;
