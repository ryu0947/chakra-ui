import axios from "axios";
import type { User } from "../types/api/user"
import { useMessage } from "./useMessage"
import { useCallback, useState } from "react"

export const useAllUsers = () => {
  const { showMessage } = useMessage();
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<Array<User>>([]);
  const getUsers = useCallback(() => {
    setLoading(true);
    axios
      .get<Array<User>>("https://jsonplaceholder.typicode.com/users/")
      .then((res) => setUsers(res.data))
      .catch(() => showMessage({ title: "ユーザーの取得に失敗しました", type: "error" }))
      .finally(() => {
        setLoading(false);
      })
  }, [showMessage]);
  return { getUsers, loading, users };
}
