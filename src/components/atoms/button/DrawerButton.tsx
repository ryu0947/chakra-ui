import { IconButton , Drawer } from "@chakra-ui/react";
import { FiMenu, FiX } from "react-icons/fi";
import { memo } from "react";

type Props = {
  open: boolean;
};

export const DrawerButton = memo((props: Props) => {
  const { open } = props;
  return (
    <Drawer.Trigger asChild>
      <IconButton
        size="sm"
        variant="plain"
        display={{ base: "block", md: "none" }}
      >
        {open ? <FiX color="#fff" /> : <FiMenu color="#fff" />}
      </IconButton>
    </Drawer.Trigger>
  );
});
