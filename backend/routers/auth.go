package routers

import (
	"strings"

	"github.com/gin-gonic/gin"
)

type JWTUser struct {
	ID       string
	Email    string
	Provider string
}

func CreateJWTUser(userid string, email string, provider string) *JWTUser {
	return &JWTUser{
		ID:       userid,
		Email:    email,
		Provider: provider,
	}
}

func AuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(401, gin.H{"error": "Unauthorized"})
			c.Abort()
			return
		}

		// Check if header starts with "Bearer " (note the space)
		if !strings.HasPrefix(authHeader, "Bearer ") {
			c.JSON(401, gin.H{"error": "Invalid authorization format"})
			c.Abort()
			return
		}

		tokenString := strings.TrimPrefix(authHeader, "Bearer ")
		if tokenString == "" {
			c.JSON(401, gin.H{"error": "Token is required"})
			c.Abort()
			return
		}

		// TODO: Validate the token (e.g., JWT validation)

		// Create a user struct and set it in context
		user := CreateJWTUser("example_user_id", "example@example.com", "example_provider")
		c.Set("user", user)

		c.Next()
	}
}
