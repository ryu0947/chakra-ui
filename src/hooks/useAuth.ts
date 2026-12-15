import axios from "axios";
import { useCallback, useState } from "react";
import type { User } from "../types/api/user";
import { useMessage } from "./useMessage";
import { useNavigate } from "react-router";

export const useAuth = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { showMessage } = useMessage();

  const login = useCallback(
    (id: string) => {
      setLoading(true);

      axios
        .get<User>(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res) => {
          if (res.data) {
            showMessage({ title: "ログインしました", type: "success" });
            navigate("/home");
          } else {
            showMessage({ title: "ユーザーが見つかりません", type: "error" });
          }
        })
        .catch(() => showMessage({ title: "ログインできません", type: "error" }))
        .finally(() => setLoading(false));
    },
    [navigate, showMessage],
  );

  return { login, loading };
};
