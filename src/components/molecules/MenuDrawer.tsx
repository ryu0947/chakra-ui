import { Drawer } from "@chakra-ui/react";
import { Link as ChakraLink } from "@chakra-ui/react";
import { Link } from "react-router";
import { memo } from "react";
import { DrawerButton } from "../atoms/button/DrawerButton";

type Props = {
    open: boolean;
    setOpen: (open: boolean) => void;

}

const menuItems = [
  { to: "/home/", label: "TOP" },
  { to: "/home/user_management/", label: "ユーザー一覧" },
  { to: "/home/setting/", label: "設定" },
];

export const MenuDrawer = memo((props: Props) => { 
    const { open, setOpen } = props;
  return (
    <Drawer.Root
      open={open}
      onOpenChange={(e) => setOpen(e.open)}
      placement="start"
    >
      <Drawer.Backdrop />
      <DrawerButton open={open} />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Body p={0} bgColor="gray.100">
            {menuItems.map((menuItem) => (
              <ChakraLink
                asChild
                key={menuItem.to}
                display="block"
                p={4}
                color="black"
                fontWeight="bold"
                _hover={{ bgColor: "gray.300", textDecoration: "none" }}
              >
                <Link to={menuItem.to} onClick={() => setOpen(false)}>
                  {menuItem.label}
                </Link>
              </ChakraLink>
            ))}
          </Drawer.Body>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  );
});
