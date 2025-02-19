import { AuthContext } from "@/contexts";
import { useTranslation } from "next-i18next";
import { useContext } from "react";

export default function useSidebar() {
  const { t } = useTranslation("profile");
  const { user } = useContext(AuthContext);

  return {
    t,
    user,
  };
}
