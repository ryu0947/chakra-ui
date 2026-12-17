import { Stack, CloseButton, Dialog, Field, Input } from "@chakra-ui/react";
import { memo } from "react";
import type { User } from "../../../types/api/user";

type Props = {
  user: User | null;
  open: boolean;
  onToggle: () => void;
};

export const UserDetailModal = memo((props: Props) => {
  const { user, open, onToggle } = props;
  return (
    <>
      <Dialog.Root
        trapFocus={false}
        open={open}
        onOpenChange={() => onToggle()}
        motionPreset="slide-in-bottom"
      >
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content pb={4} bgColor="white">
            <Dialog.CloseTrigger asChild>
              <CloseButton color="black" bgColor="transparent" />
            </Dialog.CloseTrigger>
            <Dialog.Header>
              <Dialog.Title>ユーザー詳細</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body mx={4}>
              <Stack gap={4}>
                <Field.Root>
                  <Field.Label>名前</Field.Label>
                  <Input value={user?.username} borderColor="gray.200" readOnly />
                </Field.Root>
                <Field.Root>
                  <Field.Label>フルネーム</Field.Label>
                  <Input value={user?.name} borderColor="gray.200" readOnly />
                </Field.Root>
                <Field.Root>
                  <Field.Label>MAIL</Field.Label>
                  <Input
                    value={user?.email}
                    borderColor="gray.200"
                    readOnly
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>TEL</Field.Label>
                  <Input
                    value={user?.phone}
                    borderColor="gray.200"
                    readOnly
                  />
                </Field.Root>
              </Stack>
            </Dialog.Body>
            <Dialog.Footer />
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    </>
  );
});
