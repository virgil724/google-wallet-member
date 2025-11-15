package routers

import (
	"google-wallet-member/backend/models"

	"github.com/gin-gonic/gin"
	"github.com/go-faker/faker/v4"
)

func UserAutoCreateMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		// Check if user exists in context
		val, exists := c.Get("user")
		if !exists {
			// Auto-create a demo user
			c.AbortWithStatus(401)
		}

		user, ok := val.(*JWTUser)

		if !ok {
			c.AbortWithStatus(401)
		}
		// Check if user ID not in database
		userIdentity, err := models.FindUserIdentityWithProviderId(
			user.Provider, user.ID,
		)
		if err != nil || userIdentity == nil {
			// Auto-create user logic here
			name := faker.Name()
			_, err := models.CreateUserWithIdentity(
				user.Email,
				name,
				user.Provider,
				user.ID,
			)
			if err != nil {
				c.AbortWithStatus(500)
			}
		}

		c.Next()
	}
}
