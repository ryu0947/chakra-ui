import { useCallback, useState } from "react";
import type { User } from "../types/api/user"

type Props = {
  id: number;
  users: Array<User>;
  onToggle: () => void;
}

export const useSelectUser = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const onSelectUser = useCallback((props: Props) => {
    const { id, users, onToggle } = props;
    const targetUser = users.find((user) => user.id === id);
    setSelectedUser(targetUser!);
    onToggle();
  }, []);

  return { onSelectUser, selectedUser };
};
