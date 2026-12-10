-- name: ListAllVariations :many
SELECT * FROM variation
ORDER BY id
LIMIT $1
OFFSET $2;

-- name: GetVariation :one
SELECT * FROM variation
WHERE id = $1
LIMIT 1;

-- name: CreateVariation :one
INSERT INTO variation (
  product_id,
  name
) VALUES (
  $1, $2
) RETURNING *;

-- name: UpdateVariation :one
UPDATE variation
SET
  product_id = $2,
  name = $3
WHERE id = $1
RETURNING *;

-- name: DeleteVariation :exec
DELETE FROM variation
WHERE id = $1;
