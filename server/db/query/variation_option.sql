-- name: ListAllVariationOptions :many
SELECT * FROM variation_option
ORDER BY id
LIMIT $1
OFFSET $2;

-- name: GetVariationOption :one
SELECT * FROM variation_option
WHERE id = $1
LIMIT 1;

-- name: CreateVariationOption :one
INSERT INTO variation_option (
  variation_id,
  value
) VALUES (
  $1, $2
) RETURNING *;

-- name: UpdateVariationOption :one
UPDATE variation_option
SET
  variation_id = $2,
  value = $3
WHERE id = $1
RETURNING *;

-- name: DeleteVariationOption :exec
DELETE FROM variation_option
WHERE id = $1;
