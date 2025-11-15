import { Provider } from "@/components/ui/provider";
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Heading,
  HStack,
  Input,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Link, useParams } from "react-router";
import { useState } from "react";
import { FaGift, FaStar, FaUserPlus } from "react-icons/fa";

function PublicProgram() {
  const { programId } = useParams();
  const [isJoining, setIsJoining] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // 模擬方案資料
  const programData = {
    id: programId,
    name: "創客咖啡會員俱樂部",
    description:
      "加入我們的會員俱樂部，參與精彩活動賺取點數，兌換獨家獎品和特殊體驗！從咖啡品鑑會到烘豆體驗，每個活動都讓您更接近咖啡的世界。",
    issuer: "創客咖啡 Maker Coffee",
    category: "餐飲美食",
    backgroundColor: "#8B4513",
    textColor: "#FFFFFF",
    membersCount: 1247,
    benefits: [
      "參加咖啡品鑑活動獲得 50-100 點",
      "新會員註冊即贈送 100 點",
      "邀請朋友加入額外獲得 50 點",
      "生日月份參與活動雙倍點數",
      "完成月度挑戰獲得bonus點數",
    ],
    rewards: [
      { points: 200, item: "精選咖啡豆 100g" },
      { points: 500, item: "咖啡杯具組合" },
      { points: 800, item: "手沖咖啡體驗課程" },
      { points: 1500, item: "烘豆體驗活動門票" },
    ],
    pointsRule: {
      welcomeBonus: 100,
      activityPoints: "50-100",
      referralBonus: 50,
    },
  };

  const handleJoinProgram = (e: React.FormEvent) => {
    e.preventDefault();
    setIsJoining(true);

    // 模擬加入流程
    setTimeout(() => {
      alert(
        `歡迎加入 ${programData.name}！您已獲得 ${programData.pointsRule.welcomeBonus} 點歡迎獎勵！`
      );
      setIsJoining(false);
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Provider>
      <Container maxW="4xl" py="8">
        <Stack gap="8">
          {/* 方案資訊卡片 */}
          <Card.Root
            bg={programData.backgroundColor}
            color={programData.textColor}
            size="lg"
            shadow="xl"
          >
            <Card.Body p="8">
              <Stack gap="6">
                <HStack justify="space-between" align="start">
                  <Box flex="1">
                    <Heading size="2xl" mb="3">
                      {programData.name}
                    </Heading>
                    <Text fontSize="lg" mb="4">
                      {programData.description}
                    </Text>
                    <HStack gap="4">
                      <HStack>
                        <FaUserPlus />
                        <Text fontSize="sm">
                          {programData.membersCount} 位會員
                        </Text>
                      </HStack>
                      <Badge colorScheme="whiteAlpha" variant="solid">
                        {programData.category}
                      </Badge>
                    </HStack>
                  </Box>
                </HStack>

                <Box textAlign="center" py="4">
                  <HStack justify="center" gap="8">
                    <Box textAlign="center">
                      <Text fontSize="2xl" fontWeight="bold">
                        {programData.pointsRule.activityPoints}
                      </Text>
                      <Text fontSize="sm" opacity={0.8}>
                        參與活動獲得
                      </Text>
                    </Box>
                    <FaGift size="24" />
                    <Box textAlign="center">
                      <Text fontSize="2xl" fontWeight="bold">
                        {programData.pointsRule.welcomeBonus}
                      </Text>
                      <Text fontSize="sm" opacity={0.8}>
                        新會員獎勵
                      </Text>
                    </Box>
                    <Text fontSize="xl">+</Text>
                    <Box textAlign="center">
                      <Text fontSize="2xl" fontWeight="bold">
                        {programData.pointsRule.referralBonus}
                      </Text>
                      <Text fontSize="sm" opacity={0.8}>
                        推薦好友獲得
                      </Text>
                    </Box>
                  </HStack>
                </Box>
              </Stack>
            </Card.Body>
          </Card.Root>

          {/* 賺取點數方式 */}
          <Card.Root>
            <Card.Header>
              <Heading size="lg" color="green.500">
                <FaStar color="gold" />
                賺取點數方式
              </Heading>
            </Card.Header>
            <Card.Body>
              <Stack gap="3">
                {programData.benefits.map((benefit, index) => (
                  <HStack key={index}>
                    <Box
                      bg="green.500"
                      color="white"
                      borderRadius="full"
                      width="6"
                      height="6"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      fontSize="xs"
                      fontWeight="bold"
                    >
                      {index + 1}
                    </Box>
                    <Text>{benefit}</Text>
                  </HStack>
                ))}
              </Stack>
            </Card.Body>
          </Card.Root>

          {/* 獎品兌換 */}
          <Card.Root>
            <Card.Header>
              <Heading size="lg" color="purple.500">
                <FaGift color="purple" />
                點數兌換獎品
              </Heading>
            </Card.Header>
            <Card.Body>
              <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
                {programData.rewards.map((reward, index) => (
                  <Box
                    key={index}
                    border="1px"
                    borderColor="gray.200"
                    borderRadius="md"
                    p="4"
                    _hover={{ borderColor: "purple.300", shadow: "md" }}
                    transition="all 0.2s"
                  >
                    <HStack justify="space-between" align="center">
                      <Box>
                        <Text fontWeight="medium" fontSize="sm">
                          {reward.item}
                        </Text>
                      </Box>
                      <Badge colorScheme="purple" size="lg">
                        {reward.points} 點
                      </Badge>
                    </HStack>
                  </Box>
                ))}
              </SimpleGrid>
            </Card.Body>
          </Card.Root>

          {/* 加入表單 */}
          <Card.Root>
            <Card.Header>
              <Heading size="lg" color="teal.500">
                立即加入會員
              </Heading>
              <Text color="gray.600">填寫基本資料，馬上開始享受會員優惠！</Text>
            </Card.Header>
            <Card.Body>
              <form onSubmit={handleJoinProgram}>
                <Stack gap="6">
                  <Box>
                    <Text fontWeight="medium" mb="2">
                      姓名 *
                    </Text>
                    <Input
                      placeholder="請輸入您的姓名"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      required
                    />
                  </Box>

                  <Box>
                    <Text fontWeight="medium" mb="2">
                      電子郵件 *
                    </Text>
                    <Input
                      type="email"
                      placeholder="請輸入您的電子郵件"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      required
                    />
                  </Box>

                  <Box>
                    <Text fontWeight="medium" mb="2">
                      手機號碼 *
                    </Text>
                    <Input
                      type="tel"
                      placeholder="請輸入您的手機號碼"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      required
                    />
                  </Box>

                  <Button
                    type="submit"
                    colorScheme="teal"
                    size="lg"
                    loading={isJoining}
                  >
                    <FaUserPlus />
                    {isJoining ? "加入中..." : "立即加入會員"}
                  </Button>
                </Stack>
              </form>
            </Card.Body>
          </Card.Root>

          {/* 發行商資訊 */}
          <Box textAlign="center" py="4">
            <Text fontSize="sm" color="gray.500" mb="2">
              此會員卡方案由{" "}
              <Text as="span" fontWeight="medium" color="teal.500">
                {programData.issuer}
              </Text>{" "}
              發行
            </Text>
            <Link to="/">
              <Button variant="ghost" size="sm" color="gray.500">
                ← 回到平台首頁
              </Button>
            </Link>
          </Box>
        </Stack>
      </Container>
    </Provider>
  );
}

export default PublicProgram;
