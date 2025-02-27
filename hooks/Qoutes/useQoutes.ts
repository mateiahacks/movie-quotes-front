import { GET_QOUTES_QUERY_KEY } from "@/config";
import { getQuotes } from "@/services";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

export default function useQuotes() {
  const { t } = useTranslation("news-feed");

  const { data: response } = useQuery({
    queryFn: getQuotes,
    queryKey: [GET_QOUTES_QUERY_KEY],
  });

  return {
    t,
    qoutes: response?.data ?? [],
  };
}
