import { AuthContext } from "@/contexts";
import { useTranslation } from "next-i18next";
import { useContext } from "react";

export default function useQuoteForm() {
  const { t } = useTranslation("news-feed");
  const { user } = useContext(AuthContext);

  return {
    t,
    user,
  };
}
