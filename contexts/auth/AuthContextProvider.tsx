import { ReactNode, useEffect, useState } from "react";
import { User } from "@/types";
import { AuthContext } from "./AuthContext";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getUser, logout } from "@/services/auth";
import { GET_USER_QUERY_KEY } from "@/config";
import { useRouter } from "next/router";

const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const { pathname, push } = useRouter();
  const { mutate: mutateLogout } = useMutation({
    mutationFn: () => logout(),
    onSuccess: () => {
      push("/").then(() => setUser(null));
    },
  });
  const {
    isSuccess,
    isError,
    data: response,
  } = useQuery({
    queryFn: () => getUser(),
    enabled: pathname !== "/500",
    queryKey: [GET_USER_QUERY_KEY],
  });

  const storeUser = (data: User) => {
    setUser(data);
  };

  const logoutUser = () => {
    mutateLogout();
  };

  useEffect(() => {
    if (isSuccess) {
      setUser(response.data);
    }
    if (isError) {
      setUser(null);
    }
  }, [isError, isSuccess, response]);

  return (
    <AuthContext.Provider value={{ user, logout: logoutUser, storeUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
