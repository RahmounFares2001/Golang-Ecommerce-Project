postgres:
	sudo docker run --name ecommerceGoProject --network ecommerce-network -p 5432:5432 -e POSTGRES_USER=fares -e POSTGRES_PASSWORD=fares -d postgres:latest

createdb:
	sudo docker exec -it ecommerceGoProject createdb --username=fares --owner=fares ecommerceDB

dropdb:
	sudo docker exec -it ecommerceGoProject psql -U fares -c 'DROP DATABASE IF EXISTS "ecommerceDB";'

migrateup:
	migrate -path db/migration -database "postgres://fares:fares@localhost:5432/ecommerceDB?sslmode=disable" -verbose up

migrateup1:
	migrate -path db/migration -database "postgres://fares:fares@localhost:5432/ecommerceDB?sslmode=disable" -verbose up 1

migratedown:
	migrate -path db/migration -database "postgres://fares:fares@localhost:5432/ecommerceDB?sslmode=disable" -verbose down

migratedown1:
	migrate -path db/migration -database "postgres://fares:fares@localhost:5432/ecommerceDB?sslmode=disable" -verbose down 1

sqlc:
	sqlc generate

server:
	go run main.go
	
.PHONY: postgres createdb dropdb migrateup migrateup1 migratedown migratedown1 sqlc server