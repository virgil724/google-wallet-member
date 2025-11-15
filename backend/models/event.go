package models

import (
	"time"

	"gorm.io/gorm"
)

// Event represents an event in the system
type Event struct {
	ID           uint   `json:"id" gorm:"primarykey" example:"1"`
	MemberCardID uint   `json:"member_card_id" gorm:"not null;index" example:"1"`
	Name         string `json:"name" gorm:"not null" example:"會員日活動"`
	Description  string `json:"description" example:"參加即可獲得積分"`
	Location     string `json:"location" example:"台北101"`
	// Event Settings
	IsActive     bool           `json:"is_active" gorm:"not null;default:true" example:"true"`
	StartTime    int64          `json:"start_time" gorm:"not null" example:"1699660800"`
	EndTime      int64          `json:"end_time" gorm:"not null" example:"1699747200"`
	PointsReward int            `json:"points_reward" gorm:"not null;default:0" example:"100"`
	CreatedAt    time.Time      `json:"created_at" swaggerignore:"true"`
	UpdatedAt    time.Time      `json:"updated_at" swaggerignore:"true"`
	DeletedAt    gorm.DeletedAt `json:"-" gorm:"index" swaggerignore:"true"`
	//Relations
	MemberCard MemberCard `json:"member_card,omitempty" gorm:"foreignKey:MemberCardID;constraint:OnDelete:CASCADE;" swaggerignore:"true"`
}

func GetEventByID(eventID string) (*Event, error) {
	var event Event
	result := db.First(&event, eventID)
	if result.Error != nil {
		return nil, result.Error
	}
	return &event, nil
}

func AddEvent(event *Event) error {
	result := db.Create(event)
	return result.Error
}

type PointTransaction struct {
	gorm.Model
	UserCardID  uint   `gorm:"not null;index"`
	EventID     uint   `gorm:"not null;index"`
	Point       int    `gorm:"not null"`
	Type        string `gorm:"not null"` // e.g., "reward", "adjustment"
	Description string

	CreatedAt time.Time
	//Relations
	UserCard UserMemberCard `gorm:"foreignKey:UserCardID;constraint:OnDelete:CASCADE;"`
	Event    Event          `gorm:"foreignKey:EventID;"`
}

func AddPointTransaction(tx *PointTransaction) error {
	result := db.Create(tx)
	return result.Error
}
