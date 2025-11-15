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
  Table,
  Text,
} from "@chakra-ui/react";
import { Link, useParams } from "react-router";
import { useState } from "react";
import { FaEdit, FaEye, FaGift, FaUsers, FaChartLine } from "react-icons/fa";

function ManageProgram() {
  const { programId } = useParams();
  const [editingMember, setEditingMember] = useState<string | null>(null);
  const [newPoints, setNewPoints] = useState<string>("");

  // 模擬方案資料
  const programData = {
    id: programId,
    name: "精品咖啡店會員卡",
    description: "我的咖啡店忠誠顧客計畫",
    status: "active",
    createdAt: "2024-01-15",
    membersCount: 156,
    totalPointsIssued: 25670,
    backgroundColor: "#8B4513",
    textColor: "#FFFFFF",
  };

  // 模擬會員資料
  const [members, setMembers] = useState([
    {
      id: "m001",
      name: "王小明",
      email: "wang@example.com",
      phone: "0912-345-678",
      points: 450,
      level: "Gold",
      joinedAt: "2024-01-20",
      lastActivity: "2024-03-15",
    },
    {
      id: "m002",
      name: "李美麗",
      email: "li@example.com",
      phone: "0923-456-789",
      points: 280,
      level: "Silver",
      joinedAt: "2024-02-10",
      lastActivity: "2024-03-14",
    },
    {
      id: "m003",
      name: "張大華",
      email: "zhang@example.com",
      phone: "0934-567-890",
      points: 820,
      level: "Platinum",
      joinedAt: "2024-01-05",
      lastActivity: "2024-03-16",
    },
    {
      id: "m004",
      name: "陳雅婷",
      email: "chen@example.com",
      phone: "0945-678-901",
      points: 150,
      level: "Bronze",
      joinedAt: "2024-03-01",
      lastActivity: "2024-03-10",
    },
  ]);

  const handleEditPoints = (memberId: string, currentPoints: number) => {
    setEditingMember(memberId);
    setNewPoints(currentPoints.toString());
  };

  const handleSavePoints = (memberId: string) => {
    const points = parseInt(newPoints);
    if (!isNaN(points) && points >= 0) {
      setMembers((prevMembers) =>
        prevMembers.map((member) =>
          member.id === memberId
            ? { ...member, points, level: getLevel(points) }
            : member
        )
      );
    }
    setEditingMember(null);
    setNewPoints("");
  };

  const handleCancelEdit = () => {
    setEditingMember(null);
    setNewPoints("");
  };

  const getLevel = (points: number): string => {
    if (points >= 1000) return "Platinum";
    if (points >= 500) return "Gold";
    if (points >= 200) return "Silver";
    return "Bronze";
  };

  const getLevelColor = (level: string): string => {
    switch (level) {
      case "Platinum":
        return "purple";
      case "Gold":
        return "yellow";
      case "Silver":
        return "gray";
      case "Bronze":
        return "orange";
      default:
        return "gray";
    }
  };

  const stats = [
    {
      title: "總會員數",
      value: programData.membersCount,
      icon: FaUsers,
      color: "blue",
    },
    {
      title: "已發放點數",
      value: programData.totalPointsIssued.toLocaleString(),
      icon: FaGift,
      color: "green",
    },
    {
      title: "活躍會員",
      value: Math.floor(programData.membersCount * 0.7),
      icon: FaChartLine,
      color: "purple",
    },
  ];

  return (
    <Provider>
      <Container maxW="7xl" py="8">
        <Stack gap="8">
          {/* 頁面標題 */}
          <HStack justify="space-between">
            <Box>
              <Heading size="xl" color="teal.500" mb="2">
                管理方案：{programData.name}
              </Heading>
              <Text color="gray.600">管理會員資料、更新點數並查看方案統計</Text>
            </Box>
            <HStack gap="3">
              <Link to={`/program/${programId}`}>
                <Button variant="outline">
                  <FaEye />
                  預覽公開頁面
                </Button>
              </Link>
              <Button colorScheme="teal">
                <FaEdit />
                編輯方案
              </Button>
            </HStack>
          </HStack>

          {/* 統計卡片 */}
          <SimpleGrid columns={{ base: 1, md: 3 }} gap="6">
            {stats.map((stat) => {
              const IconComponent = stat.icon;
              return (
                <Card.Root key={stat.title}>
                  <Card.Body p="6">
                    <HStack>
                      <Box color={`${stat.color}.500`} fontSize="2xl">
                        <IconComponent />
                      </Box>
                      <Box>
                        <Text fontSize="2xl" fontWeight="bold">
                          {stat.value}
                        </Text>
                        <Text color="gray.600" fontSize="sm">
                          {stat.title}
                        </Text>
                      </Box>
                    </HStack>
                  </Card.Body>
                </Card.Root>
              );
            })}
          </SimpleGrid>

          {/* 會員列表 */}
          <Card.Root>
            <Card.Header>
              <Heading size="lg">會員管理</Heading>
              <Text color="gray.600">查看和管理所有會員的點數與等級</Text>
            </Card.Header>
            <Card.Body>
              <Box overflowX="auto">
                <Table.Root>
                  <Table.Header>
                    <Table.Row>
                      <Table.ColumnHeader>會員資訊</Table.ColumnHeader>
                      <Table.ColumnHeader>聯絡方式</Table.ColumnHeader>
                      <Table.ColumnHeader>點數</Table.ColumnHeader>
                      <Table.ColumnHeader>等級</Table.ColumnHeader>
                      <Table.ColumnHeader>加入日期</Table.ColumnHeader>
                      <Table.ColumnHeader>最後活動</Table.ColumnHeader>
                      <Table.ColumnHeader>操作</Table.ColumnHeader>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {members.map((member) => (
                      <Table.Row key={member.id}>
                        <Table.Cell>
                          <Box>
                            <Text fontWeight="medium">{member.name}</Text>
                            <Text fontSize="sm" color="gray.500">
                              ID: {member.id}
                            </Text>
                          </Box>
                        </Table.Cell>
                        <Table.Cell>
                          <Box>
                            <Text fontSize="sm">{member.email}</Text>
                            <Text fontSize="sm" color="gray.500">
                              {member.phone}
                            </Text>
                          </Box>
                        </Table.Cell>
                        <Table.Cell>
                          {editingMember === member.id ? (
                            <HStack gap="2">
                              <Input
                                type="number"
                                value={newPoints}
                                onChange={(e) => setNewPoints(e.target.value)}
                                width="100px"
                                size="sm"
                              />
                              <Button
                                size="sm"
                                colorScheme="green"
                                onClick={() => handleSavePoints(member.id)}
                              >
                                保存
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={handleCancelEdit}
                              >
                                取消
                              </Button>
                            </HStack>
                          ) : (
                            <Text fontWeight="medium">{member.points}</Text>
                          )}
                        </Table.Cell>
                        <Table.Cell>
                          <Badge colorScheme={getLevelColor(member.level)}>
                            {member.level}
                          </Badge>
                        </Table.Cell>
                        <Table.Cell>
                          <Text fontSize="sm">{member.joinedAt}</Text>
                        </Table.Cell>
                        <Table.Cell>
                          <Text fontSize="sm">{member.lastActivity}</Text>
                        </Table.Cell>
                        <Table.Cell>
                          {editingMember !== member.id && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                handleEditPoints(member.id, member.points)
                              }
                            >
                              <FaEdit />
                              編輯點數
                            </Button>
                          )}
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              </Box>
            </Card.Body>
          </Card.Root>

          {/* 返回按鈕 */}
          <Box textAlign="center" pt="4">
            <Link to="/dashboard">
              <Button variant="ghost" color="gray.500">
                ← 返回儀表板
              </Button>
            </Link>
          </Box>
        </Stack>
      </Container>
    </Provider>
  );
}

export default ManageProgram;
