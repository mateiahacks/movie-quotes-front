import { AuthContext } from "@/contexts";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useContext } from "react";

export default function useSidebar() {
  const { t } = useTranslation("profile");
  const { user } = useContext(AuthContext);
  const { pathname } = useRouter();

  return {
    t,
    user,
    isActive: (path: string) => path === pathname,
  };
}
