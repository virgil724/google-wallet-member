import { Provider } from "@/components/ui/provider";
import {
  Box,
  Button,
  Card,
  Center,
  Container,
  Heading,
  HStack,
  Link,
  Stack,
  Text,
} from "@chakra-ui/react";
import { FaGoogle, FaFacebook, FaGithub, FaApple } from "react-icons/fa";

function Login() {
  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
    // 在這裡添加實際的社交登入邏輯
  };

  return (
    <Provider>
      <Container
        maxW="lg"
        py={{ base: "12", md: "24" }}
        px={{ base: "0", sm: "8" }}
      >
        <Stack gap="8">
          <Stack gap="6">
            <Center>
              <Heading size="4xl" color="teal.500">
                歡迎回來
              </Heading>
            </Center>
            <Center>
              <Text color="gray.500" fontSize="lg">
                選擇您偏好的登入方式
              </Text>
            </Center>
          </Stack>

          <Card.Root maxW="md" mx="auto" p="6" shadow="lg">
            <Card.Body>
              <Stack gap="6">
                {/* Google Login */}
                <Button
                  onClick={() => handleSocialLogin("Google")}
                  size="lg"
                  width="full"
                  colorScheme="red"
                  variant="outline"
                >
                  <FaGoogle />
                  使用 Google 登入
                </Button>

                {/* Facebook Login */}
                <Button
                  onClick={() => handleSocialLogin("Facebook")}
                  size="lg"
                  width="full"
                  colorScheme="blue"
                  variant="outline"
                >
                  <FaFacebook />
                  使用 Facebook 登入
                </Button>

                {/* GitHub Login */}
                <Button
                  onClick={() => handleSocialLogin("GitHub")}
                  size="lg"
                  width="full"
                  colorScheme="gray"
                  variant="outline"
                >
                  <FaGithub />
                  使用 GitHub 登入
                </Button>

                {/* Apple Login */}
                <Button
                  onClick={() => handleSocialLogin("Apple")}
                  size="lg"
                  width="full"
                  bg="black"
                  color="white"
                  _hover={{
                    bg: "gray.800",
                  }}
                >
                  <FaApple />
                  使用 Apple ID 登入
                </Button>

                {/* Divider */}
                <HStack width="full">
                  <Box flex="1" height="1px" bg="gray.200" />
                  <Text px="3" color="gray.500" fontSize="sm">
                    或
                  </Text>
                  <Box flex="1" height="1px" bg="gray.200" />
                </HStack>

                {/* Traditional Login Link */}
                <Link
                  href="#"
                  color="teal.500"
                  fontSize="sm"
                  fontWeight="medium"
                  textAlign="center"
                  _hover={{
                    textDecoration: "underline",
                  }}
                >
                  使用電子郵件和密碼登入
                </Link>
              </Stack>
            </Card.Body>
          </Card.Root>

          {/* Footer */}
          <Center>
            <Text fontSize="sm" color="gray.500">
              還沒有帳號？{" "}
              <Link
                href="#"
                color="teal.500"
                fontWeight="medium"
                _hover={{
                  textDecoration: "underline",
                }}
              >
                立即註冊
              </Link>
            </Text>
          </Center>
        </Stack>
      </Container>
    </Provider>
  );
}

export default Login;
