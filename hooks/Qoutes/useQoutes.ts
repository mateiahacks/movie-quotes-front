import { GET_QOUTES_QUERY_KEY } from "@/config";
import { getQuotes } from "@/services";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

export default function useQuotes() {
  const { t } = useTranslation("news-feed");

  const {
    data: response,
    fetchNextPage,
    hasNextPage,
    isFetching,
  } = useInfiniteQuery({
    queryKey: [GET_QOUTES_QUERY_KEY],
    queryFn: ({ pageParam = 1 }) => getQuotes(Number(pageParam)),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.data.links.next
        ? lastPage.data.meta.current_page + 1
        : undefined,
  });

  return {
    t,
    pages: response?.pages ?? [],
    fetchNextPage,
    hasNextPage,
    isFetching,
  };
}
