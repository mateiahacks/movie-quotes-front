import { AuthContext } from "@/contexts";
import { useTranslation } from "next-i18next";
import { useContext } from "react";

export default function useLanding() {
  const { t } = useTranslation("landing");
  const { user } = useContext(AuthContext);

  return {
    t,
    user,
  };
}
