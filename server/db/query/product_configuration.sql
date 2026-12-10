-- name: CreateProductConfiguration :exec
INSERT INTO product_configuration (
  product_id,
  variation_id
) VALUES (
  $1, $2
);

-- name: GetProductConfigurations :many
SELECT * FROM product_configuration
WHERE product_id = $1;

-- name: GetVariationConfigurations :many
SELECT * FROM product_configuration
WHERE variation_id = $1;

-- name: ListProductConfigurations :many
SELECT * FROM product_configuration
ORDER BY product_id, variation_id
LIMIT $1
OFFSET $2;

-- name: DeleteProductConfiguration :exec
DELETE FROM product_configuration
WHERE product_id = $1 AND variation_id = $2;

-- name: DeleteProductConfigurationsByProduct :exec
DELETE FROM product_configuration
WHERE product_id = $1;

-- name: DeleteProductConfigurationsByVariation :exec
DELETE FROM product_configuration
WHERE variation_id = $1;
