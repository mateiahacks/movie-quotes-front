import { GET_QOUTES_QUERY_KEY } from "@/config";
import { dislike, getQuotes, like } from "@/services";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useTranslation } from "next-i18next";
import useToggle from "../useToggle";
import { useRef } from "react";
import useClickAway from "../useClickAway";
import useQuoteSearch from "./useQuoteSearch";

export default function useQuotes() {
  const { t } = useTranslation("news-feed");
  const [showSearch, toggleShowSearch] = useToggle(false);
  const [showQuoteForm, toggleShowQuoteForm] = useToggle(false);
  const searchRef = useRef(null);
  const { handleSearch, movie, quote, search } = useQuoteSearch();
  const queryClient = useQueryClient();

  useClickAway(searchRef, toggleShowSearch);

  const { mutate: likeOrDislike } = useMutation({
    mutationFn: ({ id, isLikedByMe }: { id: number; isLikedByMe: boolean }) =>
      isLikedByMe ? dislike(id) : like(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GET_QOUTES_QUERY_KEY] });
    },
  });

  const {
    data: response,
    fetchNextPage,
    hasNextPage,
    isFetching,
  } = useInfiniteQuery({
    queryKey: [GET_QOUTES_QUERY_KEY, movie, quote, search],
    queryFn: ({ pageParam = 1 }) =>
      getQuotes({
        page: Number(pageParam),
        "filter[content]": quote,
        "filter[movie.title]": movie,
        "filter[search]": search,
      }),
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
    showSearch,
    toggleShowSearch,
    toggleShowQuoteForm,
    showQuoteForm,
    searchRef,
    handleSearch,
    likeOrDislike,
  };
}
