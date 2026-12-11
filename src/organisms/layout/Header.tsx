import {
  Flex,
  Heading,
  Link,
  Box,
  IconButton,
  Drawer,
  Button,
} from "@chakra-ui/react";
import { FiMenu, FiX } from "react-icons/fi";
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
        <Flex align="center" as="a" mr={8} _hover={{ cursor: "pointer" }}>
          <Heading as="h1" fontSize={{ base: "md", md: "lg" }}>
            ユーザー管理アプリ
          </Heading>
        </Flex>
        <Flex
          align="center"
          fontSize="sm"
          flexGrow={2}
          display={{ base: "none", md: "flex" }}
        >
          <Box pr={4}>
            <Link>ユーザー一覧</Link>
          </Box>
          <Link>設定</Link>
        </Flex>
        <Drawer.Root
          open={open}
          onOpenChange={(e) => setOpen(e.open)}
          placement="start"
        >
          <Drawer.Trigger asChild>
            <IconButton
              size="sm"
              variant="plain"
              display={{ base: "block", md: "none" }}
            >
              {open ? <FiX color="#fff" /> : <FiMenu color="#fff" />}
            </IconButton>
          </Drawer.Trigger>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content>
              <Drawer.Body p={0} bgColor="gray.100">
                <Button
                  w="100%"
                  bgColor="gray.100"
                  fontWeight="bold"
                  _hover={{ bgColor: "gray.300" }}
                >
                  TOP
                </Button>
                <Button
                  w="100%"
                  bgColor="gray.100"
                  fontWeight="bold"
                  _hover={{ bgColor: "gray.300" }}
                >
                  ユーザー一覧
                </Button>
                <Button
                  w="100%"
                  bgColor="gray.100"
                  fontWeight="bold"
                  _hover={{ bgColor: "gray.300" }}
                >
                  設定
                </Button>
              </Drawer.Body>
            </Drawer.Content>
          </Drawer.Positioner>
        </Drawer.Root>
      </Flex>
    </>
  );
});
