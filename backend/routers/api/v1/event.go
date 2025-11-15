package v1

import (
	"fmt"
	"google-wallet-member/backend/models"

	"github.com/gin-gonic/gin"
)

// GetEvent godoc
// @Summary Get event by ID
// @Description Get event details by event ID
// @Tags events
// @Accept json
// @Produce json
// @Param id path string true "Event ID"
// @Success 200 {object} models.Event "Successfully retrieved event"
// @Router /event/{id} [get]
func GetEvent(c *gin.Context) {
	// get id
	id := c.Param("id")

	event, err := models.GetEventByID(id)
	if err != nil {
		c.JSON(404, gin.H{"error": "Event not found"})
		return
	}

	c.JSON(200, event)
}

// CreateEvent godoc
// @Summary Create a new event
// @Description Create a new event with the provided details
// @Tags events
// @Accept json
// @Produce json
// @Param event body models.Event true "Event object to be created"
// @Success 201 {object} models.Event "Successfully created event"
// @Router /event [post]
func CreateEvent(c *gin.Context) {
	var event models.Event
	if err := c.ShouldBindJSON(&event); err != nil {
		c.JSON(400, gin.H{"error": "Invalid input"})
		return
	}
	fmt.Printf("%+v\n", event)

	c.JSON(201, event)
}
