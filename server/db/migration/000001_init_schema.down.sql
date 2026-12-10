-- Drop Foreign Key Constraints
ALTER TABLE "address" DROP CONSTRAINT IF EXISTS "address_user_id_fkey";
ALTER TABLE "user_payment_method" DROP CONSTRAINT IF EXISTS "user_payment_method_user_id_fkey";
ALTER TABLE "product" DROP CONSTRAINT IF EXISTS "product_category_id_fkey";
ALTER TABLE "product_item" DROP CONSTRAINT IF EXISTS "product_product_id_fkey";
ALTER TABLE "variation" DROP CONSTRAINT IF EXISTS "variation_product_id_fkey";
ALTER TABLE "variation_option" DROP CONSTRAINT IF EXISTS "variation_option_variation_id_fkey";
ALTER TABLE "product_configuration" DROP CONSTRAINT IF EXISTS "product_configuration_product_id_fkey";
ALTER TABLE "product_configuration" DROP CONSTRAINT IF EXISTS "product_configuration_variation_id_fkey";
ALTER TABLE "shopping_cart" DROP CONSTRAINT IF EXISTS "shopping_cart_user_id_fkey";
ALTER TABLE "shopping_cart_item" DROP CONSTRAINT IF EXISTS "shopping_cart_item_cart_id_fkey";
ALTER TABLE "shopping_cart_item" DROP CONSTRAINT IF EXISTS "shopping_cart_item_product_item_id_fkey";
ALTER TABLE "shop_order" DROP CONSTRAINT IF EXISTS "shop_order_user_id_fkey";
ALTER TABLE "shop_order" DROP CONSTRAINT IF EXISTS "shop_order_payment_method_id_fkey";
ALTER TABLE "shop_order" DROP CONSTRAINT IF EXISTS "shop_order_order_status_id_fkey";
ALTER TABLE "shop_order" DROP CONSTRAINT IF EXISTS "shop_order_shipping_address_id_fkey";
ALTER TABLE "shop_order" DROP CONSTRAINT IF EXISTS "shop_order_shipping_method_id_fkey";
ALTER TABLE "order_line" DROP CONSTRAINT IF EXISTS "order_line_payment_item_id_fkey";
ALTER TABLE "order_line" DROP CONSTRAINT IF EXISTS "order_line_order_id_fkey";
ALTER TABLE "user_review" DROP CONSTRAINT IF EXISTS "user_review_user_id_fkey";
ALTER TABLE "user_review" DROP CONSTRAINT IF EXISTS "user_review_ordered_product_id_fkey";
ALTER TABLE "coupon_category" DROP CONSTRAINT IF EXISTS "coupon_category_coupon_id_fkey";
ALTER TABLE "coupon_category" DROP CONSTRAINT IF EXISTS "coupon_category_category_id_fkey";

-- Drop Indexes
DROP INDEX IF EXISTS "users_email_address_idx";

-- Drop Tables
DROP TABLE IF EXISTS "sessions" CASCADE;
DROP TABLE IF EXISTS "user_review" CASCADE;
DROP TABLE IF EXISTS "order_line" CASCADE;
DROP TABLE IF EXISTS "shop_order" CASCADE;
DROP TABLE IF EXISTS "shopping_cart_item" CASCADE;
DROP TABLE IF EXISTS "shopping_cart" CASCADE;
DROP TABLE IF EXISTS "product_configuration" CASCADE;
DROP TABLE IF EXISTS "variation_option" CASCADE;
DROP TABLE IF EXISTS "variation" CASCADE;
DROP TABLE IF EXISTS "product_item" CASCADE;
DROP TABLE IF EXISTS "product" CASCADE;
DROP TABLE IF EXISTS "product_category" CASCADE;
DROP TABLE IF EXISTS "coupon_category" CASCADE;
DROP TABLE IF EXISTS "coupon" CASCADE;
DROP TABLE IF EXISTS "order_status" CASCADE;
DROP TABLE IF EXISTS "shipping_method" CASCADE;
DROP TABLE IF EXISTS "address" CASCADE;
DROP TABLE IF EXISTS "user_payment_method" CASCADE;
DROP TABLE IF EXISTS "users" CASCADE;
