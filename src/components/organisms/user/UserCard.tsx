import { Box, Stack, Image, Text } from "@chakra-ui/react";
import { memo } from "react";

type Props = {
  imgUrl: string;
  userName: string;
  fullName: string;
};

export const UserCard = memo((props: Props) => {
  const { imgUrl, userName, fullName } = props;
  return (
    <Box w="260px" h="260px" bg="white" borderRadius="10px" shadow="md" p={4} _hover={{ cursor: "pointer", opacity: 0.8 }}>
      <Stack textAlign="center">
        <Image borderRadius="full" boxSize="160px" src={imgUrl} m="auto" alt={userName}></Image>
        <Text fontSize="lg" fontWeight="bold">
          {userName}
        </Text>
        <Text fontSize="sm" color="gray">
          {fullName}
        </Text>
      </Stack>
    </Box>
  );
});
