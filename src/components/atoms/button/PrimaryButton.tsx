import { memo } from "react";
import { Button } from "@chakra-ui/react";

type Props = {
  children: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  onClick: () => void;
};

export const PrimaryButton = memo((props: Props) => {
  const { children, disabled = false, loading = false, onClick } = props;
  return (
    <Button bg="teal.400" color="white" fontWeight="bold" _hover={{ opacity: 0.8 }} disabled={disabled || loading} loading={loading} onClick={onClick}>
      {children}
    </Button>
  );
});
