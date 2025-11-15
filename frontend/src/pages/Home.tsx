import { Provider } from "@/components/ui/provider";
import {
  Box,
  Button,
  Card,
  Container,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Link } from "react-router";
import { FaPlus, FaTachometerAlt, FaUser, FaCog } from "react-icons/fa";

function Home() {
  const navigationItems = [
    {
      title: "登入頁面",
      description: "測試社交登入功能",
      path: "/login",
      icon: FaUser,
      color: "blue",
    },
    {
      title: "使用者儀表板",
      description: "查看我的方案和卡片",
      path: "/dashboard",
      icon: FaTachometerAlt,
      color: "green",
    },
    {
      title: "建立新方案",
      description: "創建新的會員卡方案",
      path: "/create-program",
      icon: FaPlus,
      color: "purple",
    },
    {
      title: "方案管理範例",
      description: "管理特定方案（範例）",
      path: "/my-programs/demo-program/manage",
      icon: FaCog,
      color: "orange",
    },
  ];

  return (
    <Provider>
      <Container maxW="6xl" py="12">
        <Stack gap="8">
          <Box textAlign="center">
            <Heading size="2xl" color="teal.500" mb="4">
              活動點數會員平台
            </Heading>
            <Text fontSize="lg" color="gray.600">
              參與活動賺取點數，兌換精美獎品 - 開發測試導航中心
            </Text>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <Card.Root
                  key={item.path}
                  shadow="md"
                  _hover={{ shadow: "lg", transform: "translateY(-2px)" }}
                  transition="all 0.2s"
                >
                  <Card.Body p="6">
                    <Stack gap="4">
                      <Box color={`${item.color}.500`} fontSize="2xl">
                        <IconComponent />
                      </Box>
                      <Box>
                        <Heading size="md" mb="2">
                          {item.title}
                        </Heading>
                        <Text color="gray.600" fontSize="sm">
                          {item.description}
                        </Text>
                      </Box>
                      <Link to={item.path}>
                        <Button
                          colorScheme={item.color}
                          variant="outline"
                          size="sm"
                          width="full"
                        >
                          前往
                        </Button>
                      </Link>
                    </Stack>
                  </Card.Body>
                </Card.Root>
              );
            })}
          </SimpleGrid>

          <Box textAlign="center" pt="8">
            <Text fontSize="sm" color="gray.500">
              這是開發測試環境，所有功能都是模擬實作
            </Text>
          </Box>
        </Stack>
      </Container>
    </Provider>
  );
}

export default Home;
