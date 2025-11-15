import { Provider } from "@/components/ui/provider";
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Link } from "react-router";
import { FaPlus, FaEdit, FaEye, FaCreditCard } from "react-icons/fa";

function Dashboard() {
  // 模擬資料
  const myPrograms = [
    {
      id: "coffee-activities-2024",
      name: "創客咖啡活動俱樂部",
      description: "咖啡愛好者的活動社群，參與活動賺點數兌獎品",
      membersCount: 156,
      status: "active",
      createdAt: "2024-01-15",
    },
    {
      id: "bookstore-events",
      name: "閱讀分享會",
      description: "書友聚會和讀書會活動，分享閱讀心得賺取點數",
      membersCount: 89,
      status: "active",
      createdAt: "2024-02-20",
    },
    {
      id: "fitness-challenges",
      name: "健身挑戰賽",
      description: "參與健身挑戰活動，完成目標獲得獎勵點數",
      membersCount: 45,
      status: "draft",
      createdAt: "2024-03-10",
    },
  ];

  const myCards = [
    {
      id: "coffee-activities-member",
      programName: "創客咖啡活動俱樂部",
      points: 1250,
      level: "Gold",
      issuer: "創客咖啡",
      joinedAt: "2023-06-15",
      recentActivity: "參加咖啡品鑑活動 (+100點)",
    },
    {
      id: "bookstore-events-member",
      programName: "閱讀分享會",
      points: 890,
      level: "VIP",
      issuer: "獨立書店聯盟",
      joinedAt: "2023-08-20",
      recentActivity: "分享讀書心得 (+50點)",
    },
    {
      id: "fitness-challenges-member",
      programName: "健身挑戰賽",
      points: 320,
      level: "Silver",
      issuer: "健身社群",
      joinedAt: "2024-01-10",
      recentActivity: "完成21天運動挑戰 (+200點)",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "green";
      case "draft":
        return "yellow";
      case "inactive":
        return "red";
      default:
        return "gray";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "運行中";
      case "draft":
        return "草稿";
      case "inactive":
        return "已停用";
      default:
        return "未知";
    }
  };

  return (
    <Provider>
      <Container maxW="7xl" py="8">
        <Stack gap="8">
          {/* 頁面標題 */}
          <Box>
            <Heading size="xl" color="teal.500" mb="2">
              我的儀表板
            </Heading>
            <Text color="gray.600">管理您的會員卡方案和查看擁有的卡片</Text>
          </Box>

          {/* 我建立的方案 */}
          <Box>
            <HStack justify="space-between" mb="6">
              <Heading size="lg">我建立的方案</Heading>
              <Link to="/create-program">
                <Button colorScheme="teal">
                  <FaPlus />
                  建立新方案
                </Button>
              </Link>
            </HStack>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
              {myPrograms.map((program) => (
                <Card.Root key={program.id} shadow="md">
                  <Card.Body p="6">
                    <Stack gap="4">
                      <HStack justify="space-between" align="start">
                        <Box flex="1">
                          <Heading size="md" mb="1">
                            {program.name}
                          </Heading>
                          <Text fontSize="sm" color="gray.600" mb="2">
                            {program.description}
                          </Text>
                        </Box>
                        <Badge colorScheme={getStatusColor(program.status)}>
                          {getStatusText(program.status)}
                        </Badge>
                      </HStack>

                      <HStack>
                        <Text fontSize="sm" color="gray.500">
                          會員數：{program.membersCount} 人
                        </Text>
                      </HStack>

                      <HStack gap="2">
                        <Link to={`/program/${program.id}`}>
                          <Button size="sm" variant="outline">
                            <FaEye />
                            預覽
                          </Button>
                        </Link>
                        <Link to={`/my-programs/${program.id}/manage`}>
                          <Button size="sm" colorScheme="teal">
                            <FaEdit />
                            管理
                          </Button>
                        </Link>
                      </HStack>
                    </Stack>
                  </Card.Body>
                </Card.Root>
              ))}
            </SimpleGrid>
          </Box>

          {/* 我擁有的卡片 */}
          <Box>
            <Heading size="lg" mb="6">
              我擁有的卡片
            </Heading>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
              {myCards.map((card) => (
                <Card.Root key={card.id} shadow="md">
                  <Card.Body p="6">
                    <Stack gap="4">
                      <HStack justify="space-between" align="start">
                        <Box flex="1">
                          <Heading size="md" mb="1">
                            {card.programName}
                          </Heading>
                          <Text fontSize="sm" color="gray.600">
                            發行方：{card.issuer}
                          </Text>
                        </Box>
                        <FaCreditCard color="teal" size="20" />
                      </HStack>

                      <Box>
                        <HStack justify="space-between" mb="2">
                          <Text fontSize="sm" fontWeight="medium">
                            等級：{card.level}
                          </Text>
                          <Text
                            fontSize="sm"
                            fontWeight="medium"
                            color="green.500"
                          >
                            點數：{card.points}
                          </Text>
                        </HStack>
                        <Text fontSize="xs" color="gray.500" mb="1">
                          加入日期：{card.joinedAt}
                        </Text>
                        <Text fontSize="xs" color="blue.500">
                          最近活動：{card.recentActivity}
                        </Text>
                      </Box>

                      <Button size="sm" colorScheme="teal" variant="outline">
                        兌換獎品
                      </Button>
                    </Stack>
                  </Card.Body>
                </Card.Root>
              ))}
            </SimpleGrid>
          </Box>

          {/* 返回首頁 */}
          <Box textAlign="center" pt="4">
            <Link to="/">
              <Button variant="ghost" color="gray.500">
                ← 返回首頁
              </Button>
            </Link>
          </Box>
        </Stack>
      </Container>
    </Provider>
  );
}

export default Dashboard;
