import { User } from "@/types";
import { createContext } from "react";

const defaults = {
  user: null,
  storeUser: () => {},
  logout: () => {},
  isFetching: false,
};

export const AuthContext = createContext<{
  user: User | null;
  storeUser: (data: User) => void;
  logout: () => void;
  isFetching: boolean;
}>(defaults);
