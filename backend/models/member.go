package models

import (
	"time"

	"gorm.io/gorm"
)

type MemberCard struct {
	gorm.Model
	IssuerID    uint   `gorm:"not null;index"`
	Name        string `gorm:"not null"`
	Description string
	LogoURL     string
	BgColor     string

	//Google Wallet fields

	// Card Settings
	IsActive    bool `gorm:"not null;default:true"`
	MaxIssue    uint `gorm:"not null;default:0"` // 0 means unlimited
	IssuedCount uint `gorm:"default:0"`          // 已發行數量

	// Relations
	Issuer    User             `gorm:"foreignKey:IssuerID;constraint:OnDelete:CASCADE;"`
	UserCards []UserMemberCard `gorm:"foreignKey:CardID;constraint:OnDelete:CASCADE;"`
}

type UserMemberCard struct {
	gorm.Model
	UserID     uint   `gorm:"not null;index"`
	CardID     uint   `gorm:"not null;index"`
	CardNumber string `gorm:"not null;uniqueIndex"`
	CreatedAt  time.Time

	//Relations
	User User       `gorm:"foreignKey:UserID;constraint:OnDelete:CASCADE;"`
	Card MemberCard `gorm:"foreignKey:CardID;constraint:OnDelete:CASCADE;"`
}

func (card *UserMemberCard) AfterCreate(tx *gorm.DB) (err error) {
	//TODO: Increment the IssuedCount in MemberCard
	return
}

func (card *UserMemberCard) AfterDelete(tx *gorm.DB) (err error) {
	//TODO: Decrement the IssuedCount in MemberCard
	// TODO : Send notification to user about card deletion
	return
}
