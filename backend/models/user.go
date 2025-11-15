package models

import (
	"gorm.io/gorm"
)

type User struct {
	gorm.Model
	Email string `gorm:"uniqueIndex;not null"`
	Name  string
}

type UserIdentity struct {
	gorm.Model
	UserID     uint   `gorm:"not null"`
	Provider   string `gorm:"not null"`
	ProviderID string `gorm:"not null"`
	Email      string
	User       User `gorm:"foreignKey:UserID;constraint:OnDelete:CASCADE;"`
}

func FindUserIdentityWithProviderId(provider string, providerID string) (*UserIdentity, error) {
	var userIdentity UserIdentity
	result := db.Where("provider = ? AND provider_id = ?", provider, providerID).First(&userIdentity)
	if result.Error != nil {
		return nil, result.Error
	}
	return &userIdentity, nil
}

func CreateUserWithIdentity(email string, name string, provider string, providerID string) (*User, error) {
	userIdentity := UserIdentity{
		Provider:   provider,
		ProviderID: providerID,
		Email:      email,
		User: User{
			Email: email,
			Name:  name,
		},
	}
	result := db.Create(&userIdentity)
	return &userIdentity.User, result.Error
}
