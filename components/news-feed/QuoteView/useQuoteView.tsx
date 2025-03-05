import { AuthContext } from "@/contexts";
import { useRouter } from "next/router";
import { useContext } from "react";
import { useTranslation } from "next-i18next";

export default function useQuoteView() {
  const { user } = useContext(AuthContext);
  const { t } = useTranslation("movies");
  const { locale } = useRouter();

  return {
    user,
    locale,
    t,
  };
}
