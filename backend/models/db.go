package models

import (
	"database/sql"
	"fmt"
	"os"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

var db *gorm.DB

func InitDB() (*gorm.DB, error) {
	url := fmt.Sprintf("libsql://%s?authToken=%s",
		os.Getenv("TURSO_DATABASE_URL"),
		os.Getenv("TURSO_AUTH_TOKEN"),
	)

	// 使用 libsql driver 開啟連接
	sqlDB, err := sql.Open("libsql", url)
	if err != nil {
		return nil, fmt.Errorf("failed to open db: %w", err)
	}

	// 將 sql.DB 傳給 GORM
	db, err = gorm.Open(sqlite.Dialector{Conn: sqlDB}, &gorm.Config{})
	if err != nil {
		return nil, fmt.Errorf("failed to initialize gorm: %w", err)
	}

	// AutoMigrate 所有模型
	err = db.AutoMigrate(
		&User{},
		&UserIdentity{},
		&MemberCard{},
		&UserMemberCard{},
		&Event{},
		&PointTransaction{},
	)
	if err != nil {
		return nil, fmt.Errorf("failed to auto migrate: %w", err)
	}

	return db, nil
}
