import { Stack, CloseButton, Dialog, Field, Input } from "@chakra-ui/react";
import { memo } from "react";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  userName: string;
  fullName: string;
};

export const UserDetailModal = memo((props: Props) => {
  const { open, setOpen, userName, fullName } = props;
  return (
    <>
      <Dialog.Root
        trapFocus={false}
        open={open}
        onOpenChange={(e) => setOpen(e.open)}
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
                  <Input value={userName} borderColor="gray.200" readOnly />
                </Field.Root>
                <Field.Root>
                  <Field.Label>フルネーム</Field.Label>
                  <Input value={fullName} borderColor="gray.200" readOnly />
                </Field.Root>
                <Field.Root>
                  <Field.Label>MAIL</Field.Label>
                  <Input
                    value="12345@example.com"
                    borderColor="gray.200"
                    readOnly
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>TEL</Field.Label>
                  <Input
                    value="090-1111-2222"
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
