package routers

import (
	"google-wallet-member/backend/docs"
	v1 "google-wallet-member/backend/routers/api/v1"

	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
)

func InitRouters() *gin.Engine {
	r := gin.Default()

	// Swagger Setup
	docs.SwaggerInfo.BasePath = "/api/v1"
	r.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))

	v1Group := r.Group("/api/v1")
	v1Group.Use(AuthMiddleware())
	v1Group.Use(UserAutoCreateMiddleware())
	{
		// Event routes
		eventGroup := v1Group.Group("/event")
		{
			eventGroup.GET("/:id", v1.GetEvent)
			eventGroup.POST("", v1.CreateEvent)
		}

		// Member Card routes
		memberCardGroup := v1Group.Group("/membercard")
		{
			memberCardGroup.GET("/:id", v1.GetMemberCard)
			memberCardGroup.GET("", v1.ListMemberCards)
			memberCardGroup.POST("", v1.CreateMemberCard)
			memberCardGroup.DELETE("/:id", v1.RemoveMemberCard)
			memberCardGroup.PUT("/:id", v1.UpdateMemberCard)
			memberCardGroup.PATCH("/:id", v1.UpdateMemberCard)
		}

	}
	return r
}
