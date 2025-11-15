package main

import (
	"fmt"
	"log"
	"os"

	"google-wallet-member/backend/models"
	"google-wallet-member/backend/routers"

	"github.com/joho/godotenv"
	_ "github.com/tursodatabase/libsql-client-go/libsql"
)

func main() {
	// 載入 .env 檔案
	if err := godotenv.Load(); err != nil {
		log.Println("Warning: .env file not found")
	}

	// init DB
	db, err := models.InitDB()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Database initialization failed: %s\n", err)
		os.Exit(1)
	}

	// 確保可以使用 db (避免 unused variable 錯誤)
	_ = db

	routersInit := routers.InitRouters()
	routersInit.Run()
}
