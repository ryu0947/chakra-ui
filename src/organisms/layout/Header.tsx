import { Flex, Heading, Box } from "@chakra-ui/react";
import { Link as ChakraLink } from "@chakra-ui/react";
import { Link } from "react-router";
import { MenuDrawer } from "../../components/molecules/MenuDrawer";
import { memo, useState } from "react";

export const Header = memo(() => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Flex
        as="nav"
        bgColor="teal.500"
        color="gray.50"
        align="center"
        justify="space-between"
        padding={{ base: 3, md: 5 }}
      >
        <ChakraLink asChild>
          <Heading
            as="h1"
            fontSize={{ base: "md", md: "lg" }}
            textAlign="center"
            mr={8}
            _hover={{ cursor: "pointer" }}
          >
            <Link to="/">ユーザー管理アプリ</Link>
          </Heading>
        </ChakraLink>
        <Flex
          align="center"
          fontSize="sm"
          flexGrow={2}
          display={{ base: "none", md: "flex" }}
        >
          <Box pr={4}>
            <ChakraLink asChild>
              <Link to="/home/user_management/">ユーザー一覧</Link>
            </ChakraLink>
          </Box>
          <ChakraLink asChild>
            <Link to="/home/setting/">設定</Link>
          </ChakraLink>
        </Flex>
        <MenuDrawer open={open} setOpen={setOpen} />
      </Flex>
    </>
  );
});
