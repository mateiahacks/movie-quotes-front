import { usePathname } from "next/navigation";
import { useTranslation } from "next-i18next";
import { useContext } from "react";
import { AuthContext } from "@/contexts";

export default function useHeaderState() {
  const pathname = usePathname();
  const { t } = useTranslation("landing");
  const { user, logout } = useContext(AuthContext);

  return {
    isActive: (path: string) => pathname === path,
    t,
    user,
    logout,
  };
}
