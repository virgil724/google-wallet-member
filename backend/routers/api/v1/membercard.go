package v1

import "github.com/gin-gonic/gin"

// GetMemberCard godoc
// @Summary Get a member card by ID
// @Description Retrieve a member card using its ID
// @Tags membercards
// @Param id path int true "Member Card ID"
func GetMemberCard(c *gin.Context) {
	// retrieve member card by ID
	id := c.Param("id")

	c.JSON(200, gin.H{"message": "Get member card", "id": id})
}

func ListMemberCards(c *gin.Context) {
	// list all member cards of the issuer
	c.JSON(200, gin.H{"message": "List member cards"})
}

func CreateMemberCard(c *gin.Context) {
	// create a new member card
	c.JSON(201, gin.H{"message": "Create member card"})
}

func RemoveMemberCard(c *gin.Context) {
	// remove a member card by ID
	id := c.Param("id")
	// check if member card exists and belongs to issuer
	c.JSON(200, gin.H{"message": "Remove member card", "id": id})
}

func UpdateMemberCard(c *gin.Context) {
	// update a member card by ID
	id := c.Param("id")
	c.JSON(200, gin.H{"message": "Update member card", "id": id})
}
