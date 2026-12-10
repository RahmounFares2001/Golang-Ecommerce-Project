package main

import (
	"database/sql"
	"ecommerce-backend/api"
	db "ecommerce-backend/db/sqlc"
	"ecommerce-backend/util"
	"log"

	_ "github.com/lib/pq"
)

func main() {
	config, err := util.LoadConfig(".")
	if err != nil {
		log.Fatal("cannot load config", err)
	}

	// db connection
	conn, err := sql.Open(config.DBDriver, config.DBSource)
	if err != nil {
		log.Fatal("cannot open database connection:", err)
	}

	// new store
	store := db.NewStore(conn)

	// new server instance
	server, err := api.NewServer(config, store)
	if err != nil {
		log.Fatal("cannot create server", err)
	}

	// Start
	err = server.Start(config.ServerAddress)
	if err != nil {
		log.Fatal("cannot start server", err)
	}

	log.Println("Server started successfully on", config.ServerAddress)
}
