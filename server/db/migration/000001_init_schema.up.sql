CREATE TABLE "users" (
  "id" bigserial PRIMARY KEY,
  "email_address" varchar UNIQUE NOT NULL,
  "username" varchar UNIQUE NOT NULL,
  "hashed_password" varchar NOT NULL,
  "phone_number" varchar NOT NULL,
  "is_admin" bool NOT NULL DEFAULT false,
  "createdAt" timestamptz DEFAULT (now())
);

CREATE TABLE "address" (
  "id" bigserial PRIMARY KEY,
  "user_id" bigint NOT NULL,
  "country" varchar NOT NULL,
  "street_address" varchar NOT NULL,
  "state" varchar NOT NULL,
  "city" varchar NOT NULL,
  "zip_code" varchar NOT NULL,
  "createdAt" timestamptz DEFAULT (now())
);

CREATE TABLE "user_payment_method" (
  "id" bigserial PRIMARY KEY,
  "user_id" bigint NOT NULL,
  "holder_name" varchar NOT NULL,
  "card_number" varchar NOT NULL,
  "ccv" varchar NOT NULL,
  "expiration_date" date NOT NULL,
  "is_default" bool NOT NULL,
  "createdAt" timestamptz DEFAULT (now())
);

CREATE TABLE "product" (
  "id" bigserial PRIMARY KEY,
  "category_id" bigint NOT NULL,
  "name" varchar NOT NULL,
  "description" varchar NOT NULL,
  "price" decimal(10,2) NOT NULL,
  "product_image" varchar,
  "available" bool NOT NULL,
  "createdAt" timestamptz DEFAULT (now())
);

CREATE TABLE "product_category" (
  "id" bigserial PRIMARY KEY,
  "name" varchar NOT NULL
);

CREATE TABLE "product_item" (
  "id" bigserial PRIMARY KEY,
  "product_id" bigint NOT NULL,
  "sku" varchar NOT NULL,
  "quantity_in_stock" bigint NOT NULL,
  "price" decimal(10,2) NOT NULL,
  "product_image" varchar,
  "available" bool NOT NULL
);

CREATE TABLE "variation" (
  "id" bigserial PRIMARY KEY,
  "product_id" bigint NOT NULL,
  "name" varchar NOT NULL
);

CREATE TABLE "variation_option" (
  "id" bigserial PRIMARY KEY,
  "variation_id" bigint NOT NULL,
  "value" varchar NOT NULL
);

CREATE TABLE "product_configuration" (
  "product_id" bigint NOT NULL,
  "variation_id" bigint NOT NULL,
  PRIMARY KEY ("product_id", "variation_id")
);

CREATE TABLE "shopping_cart" (
  "id" bigserial PRIMARY KEY,
  "user_id" bigint NOT NULL,
  "createdAt" timestamptz DEFAULT (now())
);

CREATE TABLE "shopping_cart_item" (
  "id" bigserial PRIMARY KEY,
  "cart_id" bigint NOT NULL,
  "product_item_id" bigint NOT NULL,
  "quantity" bigint NOT NULL
);

CREATE TABLE "shop_order" (
  "id" bigserial PRIMARY KEY,
  "user_id" bigint NOT NULL,
  "payment_method_id" bigint NOT NULL,
  "order_status_id" bigint NOT NULL,
  "shipping_address_id" bigint NOT NULL,
  "shipping_method_id" bigint NOT NULL,
  "createdAt" timestamptz DEFAULT (now())
);

CREATE TABLE "shipping_method" (
  "id" bigserial PRIMARY KEY,
  "name" varchar NOT NULL,
  "price" decimal(10,2) NOT NULL
);

CREATE TABLE "order_status" (
  "id" bigserial PRIMARY KEY,
  "status" varchar NOT NULL,
  "createdAt" timestamptz DEFAULT (now())
);

CREATE TABLE "order_line" (
  "id" bigserial PRIMARY KEY,
  "payment_item_id" bigint NOT NULL,
  "order_id" bigint NOT NULL,
  "quantity" bigint NOT NULL,
  "price" decimal(10,2) NOT NULL,
  "createdAt" timestamptz DEFAULT (now())
);

CREATE TABLE "user_review" (
  "id" bigserial PRIMARY KEY,
  "user_id" bigint NOT NULL,
  "ordered_product_id" bigint NOT NULL,
  "rating_value" bigint NOT NULL,
  "comment" varchar NOT NULL,
  "createdAt" timestamptz DEFAULT (now())
);

CREATE TABLE "coupon" (
  "id" bigserial PRIMARY KEY,
  "value" varchar NOT NULL,
  "discount_rate" bigint NOT NULL,
  "start_date" date NOT NULL,
  "end_date" date NOT NULL
);

CREATE TABLE "coupon_category" (
  "coupon_id" bigint NOT NULL,
  "category_id" bigint NOT NULL
);

CREATE INDEX ON "users" ("email_address");

COMMENT ON COLUMN "shipping_method"."name" IS 'Enum: free, local, vip';

COMMENT ON COLUMN "order_status"."status" IS 'Enum: pending, confirmed, shipped, delivered, canceled, returned, refunded';

-- Foreign keys / cascading deletes
ALTER TABLE "address" ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE;
ALTER TABLE "user_payment_method" ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE;
ALTER TABLE "product" ADD FOREIGN KEY ("category_id") REFERENCES "product_category" ("id") ON DELETE CASCADE;
ALTER TABLE "product_item" ADD FOREIGN KEY ("product_id") REFERENCES "product" ("id") ON DELETE CASCADE;
ALTER TABLE "variation" ADD FOREIGN KEY ("product_id") REFERENCES "product" ("id") ON DELETE CASCADE;
ALTER TABLE "variation_option" ADD FOREIGN KEY ("variation_id") REFERENCES "variation" ("id") ON DELETE CASCADE;
ALTER TABLE "product_configuration" ADD FOREIGN KEY ("product_id") REFERENCES "product" ("id") ON DELETE CASCADE;
ALTER TABLE "product_configuration" ADD FOREIGN KEY ("variation_id") REFERENCES "variation" ("id") ON DELETE CASCADE;
ALTER TABLE "shopping_cart" ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE;
ALTER TABLE "shopping_cart_item" ADD FOREIGN KEY ("cart_id") REFERENCES "shopping_cart" ("id") ON DELETE CASCADE;
ALTER TABLE "shopping_cart_item" ADD FOREIGN KEY ("product_item_id") REFERENCES "product_item" ("id") ON DELETE CASCADE;
ALTER TABLE "shop_order" ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE;
ALTER TABLE "shop_order" ADD FOREIGN KEY ("payment_method_id") REFERENCES "user_payment_method" ("id") ON DELETE CASCADE;
ALTER TABLE "shop_order" ADD FOREIGN KEY ("order_status_id") REFERENCES "order_status" ("id") ON DELETE CASCADE;
ALTER TABLE "shop_order" ADD FOREIGN KEY ("shipping_address_id") REFERENCES "address" ("id") ON DELETE CASCADE;
ALTER TABLE "shop_order" ADD FOREIGN KEY ("shipping_method_id") REFERENCES "shipping_method" ("id") ON DELETE CASCADE;
ALTER TABLE "order_line" ADD FOREIGN KEY ("payment_item_id") REFERENCES "product_item" ("id") ON DELETE CASCADE;
ALTER TABLE "order_line" ADD FOREIGN KEY ("order_id") REFERENCES "shop_order" ("id") ON DELETE CASCADE;
ALTER TABLE "user_review" ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE;
ALTER TABLE "user_review" ADD FOREIGN KEY ("ordered_product_id") REFERENCES "order_line" ("id") ON DELETE CASCADE;
ALTER TABLE "coupon_category" ADD FOREIGN KEY ("coupon_id") REFERENCES "coupon" ("id") ON DELETE CASCADE;
ALTER TABLE "coupon_category" ADD FOREIGN KEY ("category_id") REFERENCES "product_category" ("id") ON DELETE CASCADE;


-- Sessions table
CREATE TABLE "sessions" (
  "id" uuid PRIMARY KEY, 
  "user_id" bigint NOT NULL, 
  "refresh_token" varchar NOT NULL, -- token for session renewal
  "user_agent" varchar NOT NULL, -- Browser/device info
  "ip_address" varchar NOT NULL, -- IP address of the user
  "is_blocked" boolean NOT NULL DEFAULT false, -- For revoking sessions
  "expired_at" timestamptz NOT NULL, -- Expiration timestamp
  "last_used_at" timestamptz DEFAULT now(), -- Last activity timestamp
  "created_at" timestamptz DEFAULT now() -- Creation timestamp
);

ALTER TABLE "sessions" ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE;

-- Indexing
CREATE INDEX ON "sessions" ("user_id");
CREATE INDEX ON "sessions" ("refresh_token");
