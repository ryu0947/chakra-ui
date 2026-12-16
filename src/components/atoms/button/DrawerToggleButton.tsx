import { IconButton } from "@chakra-ui/react";
import { FiMenu, FiX } from "react-icons/fi";
import { memo } from "react";

type Props = {
  open: boolean;
  onClick: () => void;
};

export const DrawerToggleButton = memo((props: Props) => {
  const { open, onClick } = props;
  return (
    <IconButton
      size="sm"
      variant="plain"
      display={{ base: "block", md: "none" }}
      onClick={onClick}
    >
      {open ? <FiX color="#fff" /> : <FiMenu color="#fff" />}
    </IconButton>
  );
});
