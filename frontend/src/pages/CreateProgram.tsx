import { Provider } from "@/components/ui/provider";
import {
  Box,
  Button,
  Card,
  Container,
  Heading,
  HStack,
  Input,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { Link } from "react-router";
import { useState } from "react";
import { FaSave, FaEye } from "react-icons/fa";

function CreateProgram() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    pointsPerPurchase: "",
    minimumSpend: "",
    welcomeBonus: "",
    backgroundColor: "#319795",
    textColor: "#FFFFFF",
    logo: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("建立方案:", formData);
    // 這裡可以添加實際的提交邏輯
    alert("方案建立成功！（模擬）");
  };

  const categories = [
    { value: "food", label: "餐飲美食" },
    { value: "retail", label: "零售購物" },
    { value: "service", label: "服務業" },
    { value: "entertainment", label: "娛樂休閒" },
    { value: "fitness", label: "健身運動" },
    { value: "education", label: "教育培訓" },
    { value: "other", label: "其他" },
  ];

  return (
    <Provider>
      <Container maxW="4xl" py="8">
        <Stack gap="8">
          {/* 頁面標題 */}
          <Box>
            <Heading size="xl" color="teal.500" mb="2">
              建立新會員卡方案
            </Heading>
            <Text color="gray.600">
              設計並建立您專屬的會員卡方案，吸引更多忠誠顧客
            </Text>
          </Box>

          <form onSubmit={handleSubmit}>
            <Stack gap="8">
              {/* 基本資訊 */}
              <Card.Root>
                <Card.Header>
                  <Heading size="md">基本資訊</Heading>
                </Card.Header>
                <Card.Body>
                  <Stack gap="6">
                    <Box>
                      <Text fontWeight="medium" mb="2">
                        方案名稱 *
                      </Text>
                      <Input
                        placeholder="例如：咖啡店會員卡、書店忠誠計畫"
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        required
                      />
                    </Box>

                    <Box>
                      <Text fontWeight="medium" mb="2">
                        方案描述 *
                      </Text>
                      <Textarea
                        placeholder="描述您的會員卡方案特色和優惠..."
                        rows={4}
                        value={formData.description}
                        onChange={(e) =>
                          handleInputChange("description", e.target.value)
                        }
                        required
                      />
                    </Box>

                    <Box>
                      <Text fontWeight="medium" mb="2">
                        方案類別 *
                      </Text>
                      <Box
                        as="select"
                        value={formData.category}
                        onChange={(e: any) =>
                          handleInputChange("category", e.target.value)
                        }
                        p="2"
                        borderWidth="1px"
                        borderRadius="md"
                        bg="white"
                        w="full"
                        required
                      >
                        <option value="">選擇方案類別</option>
                        {categories.map((category) => (
                          <option key={category.value} value={category.value}>
                            {category.label}
                          </option>
                        ))}
                      </Box>
                    </Box>
                  </Stack>
                </Card.Body>
              </Card.Root>

              {/* 點數與獎品設定 */}
              <Card.Root>
                <Card.Header>
                  <Heading size="md">點數與獎品設定</Heading>
                </Card.Header>
                <Card.Body>
                  <Stack gap="6">
                    <Box>
                      <Text fontWeight="medium" mb="2">
                        新會員歡迎獎勵
                      </Text>
                      <HStack>
                        <Input
                          type="number"
                          placeholder="100"
                          value={formData.welcomeBonus}
                          onChange={(e) =>
                            handleInputChange("welcomeBonus", e.target.value)
                          }
                          width="120px"
                        />
                        <Text>點</Text>
                      </HStack>
                      <Text fontSize="sm" color="gray.500" mt="1">
                        新會員加入時自動獲得的點數
                      </Text>
                    </Box>

                    <Box>
                      <Text fontWeight="medium" mb="2">
                        活動點數設定
                      </Text>
                      <Text fontSize="sm" color="gray.600" mb="3">
                        會員主要通過參與各種活動來獲得點數，例如：
                      </Text>
                      <Stack gap="2" pl="4">
                        <Text fontSize="sm" color="gray.600">
                          • 參加線上/線下活動
                        </Text>
                        <Text fontSize="sm" color="gray.600">
                          • 完成任務挑戰
                        </Text>
                        <Text fontSize="sm" color="gray.600">
                          • 分享推薦好友
                        </Text>
                        <Text fontSize="sm" color="gray.600">
                          • 節日特殊活動
                        </Text>
                      </Stack>
                    </Box>

                    <Box>
                      <Text fontWeight="medium" mb="2">
                        獎品兌換說明
                      </Text>
                      <Textarea
                        placeholder="描述會員可以用點數兌換的獎品類型，例如：實體商品、優惠券、體驗活動等..."
                        rows={3}
                        value={formData.description}
                        onChange={(e) =>
                          handleInputChange("description", e.target.value)
                        }
                      />
                    </Box>
                  </Stack>
                </Card.Body>
              </Card.Root>

              {/* 卡片設計 */}
              <Card.Root>
                <Card.Header>
                  <Heading size="md">卡片設計</Heading>
                </Card.Header>
                <Card.Body>
                  <Stack gap="6">
                    <HStack gap="6">
                      <Box>
                        <Text fontWeight="medium" mb="2">
                          背景顏色
                        </Text>
                        <Input
                          type="color"
                          value={formData.backgroundColor}
                          onChange={(e) =>
                            handleInputChange("backgroundColor", e.target.value)
                          }
                          width="80px"
                          height="40px"
                        />
                      </Box>

                      <Box>
                        <Text fontWeight="medium" mb="2">
                          文字顏色
                        </Text>
                        <Input
                          type="color"
                          value={formData.textColor}
                          onChange={(e) =>
                            handleInputChange("textColor", e.target.value)
                          }
                          width="80px"
                          height="40px"
                        />
                      </Box>
                    </HStack>

                    <Box>
                      <Text fontWeight="medium" mb="2">
                        Logo URL（選填）
                      </Text>
                      <Input
                        placeholder="https://example.com/logo.png"
                        value={formData.logo}
                        onChange={(e) =>
                          handleInputChange("logo", e.target.value)
                        }
                      />
                    </Box>

                    {/* 卡片預覽 */}
                    <Box>
                      <Text fontWeight="medium" mb="3">
                        卡片預覽
                      </Text>
                      <Box
                        bg={formData.backgroundColor}
                        color={formData.textColor}
                        p="6"
                        borderRadius="lg"
                        maxW="300px"
                        shadow="md"
                      >
                        <Stack gap="3">
                          <Heading size="md">
                            {formData.name || "方案名稱"}
                          </Heading>
                          <Text fontSize="sm">
                            {formData.description || "方案描述"}
                          </Text>
                          <HStack justify="space-between" fontSize="sm">
                            <Text>點數：0</Text>
                            <Text>等級：會員</Text>
                          </HStack>
                        </Stack>
                      </Box>
                    </Box>
                  </Stack>
                </Card.Body>
              </Card.Root>

              {/* 操作按鈕 */}
              <HStack justify="space-between">
                <Link to="/dashboard">
                  <Button variant="outline">取消</Button>
                </Link>

                <HStack gap="3">
                  <Button variant="outline">
                    <FaEye />
                    預覽
                  </Button>
                  <Button type="submit" colorScheme="teal">
                    <FaSave />
                    建立方案
                  </Button>
                </HStack>
              </HStack>
            </Stack>
          </form>
        </Stack>
      </Container>
    </Provider>
  );
}

export default CreateProgram;
