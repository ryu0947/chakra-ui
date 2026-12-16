import { Box, Stack, Image, Text } from "@chakra-ui/react";
import { UserDetailModal } from "../../organisms/user/UserDetailModal";
import { memo, useState } from "react";

type Props = {
  imgUrl: string;
  userName: string;
  fullName: string;
};

export const UserCard = memo((props: Props) => {
  const [open, setOpen] = useState(false);
  const onClickDialog = () => {
    setOpen(!open);
  };
  const { imgUrl, userName, fullName } = props;
  return (
    <>
      <Box
        w="260px"
        h="260px"
        bg="white"
        borderRadius="10px"
        shadow="md"
        p={4}
        onClick={onClickDialog}
        _hover={{ cursor: "pointer", opacity: 0.8 }}
      >
        <Stack textAlign="center">
          <Image
            borderRadius="full"
            boxSize="160px"
            src={imgUrl}
            m="auto"
            alt={userName}
          ></Image>
          <Text fontSize="lg" fontWeight="bold">
            {userName}
          </Text>
          <Text fontSize="sm" color="gray">
            {fullName}
          </Text>
        </Stack>
      </Box>
      <UserDetailModal
        open={open}
        setOpen={setOpen}
        userName={userName}
        fullName={fullName}
      />
    </>
  );
});
