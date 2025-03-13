import { AuthContext } from "@/contexts";
import { Quote } from "@/types";
import { useRouter } from "next/router";
import { useContext } from "react";
import { useTranslation } from "next-i18next";

export default function useQuoteCard(quote: Quote) {
  const { locale } = useRouter();
  const { user } = useContext(AuthContext);
  const { t } = useTranslation("news-feed");

  return {
    locale,
    isLikedByMe: user && quote.likes.find((like) => like.user_id === user.id),
    t,
  };
}
