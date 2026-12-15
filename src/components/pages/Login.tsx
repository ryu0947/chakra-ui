import { memo, type ChangeEvent } from "react";
import { Flex, Box, Heading, Separator, Input, Stack } from "@chakra-ui/react";
import { PrimaryButton } from "../atoms/button/PrimaryButton";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export const Login = memo(() => {
  const [userId, setUserId] = useState("");
  const { login, loading } = useAuth();
  const onChangeUserId = (e: ChangeEvent<HTMLInputElement>) => setUserId(e.target.value);

  const onClickLogin = () => login(userId);

  return (
    <Flex align="center" justify="center" height="100vh">
      <Box bg="white" w="sm" p={4} borderRadius="md" shadow="md">
        <Heading as="h1" size="2xl" textAlign="center">
          ユーザー管理アプリ
        </Heading>
        <Separator my={4} borderColor="gray.200" />
        <Stack gap={6} py={4} px={10}>
          <Input placeholder="ユーザーID" borderColor="gray.200" value={userId} onChange={onChangeUserId} />
          <PrimaryButton disabled={userId === ""} loading={loading} onClick={onClickLogin}>
            ログイン
          </PrimaryButton>
        </Stack>
      </Box>
    </Flex>
  );
});
