import { AuthContext } from "@/contexts";
import { useRouter } from "next/router";
import { useContext } from "react";
import { useTranslation } from "next-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GET_MOVIE_QUERY_KEY } from "@/config";
import { dislike, like } from "@/services";
import { Quote } from "@/types";

export default function useQuoteView(quote: Quote) {
  const { user } = useContext(AuthContext);
  const { t } = useTranslation("movies");
  const { locale } = useRouter();

  const queryClient = useQueryClient();

  const { mutate: likeOrDislike } = useMutation({
    mutationFn: ({ id, isLikedByMe }: { id: number; isLikedByMe: boolean }) =>
      isLikedByMe ? dislike(id) : like(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GET_MOVIE_QUERY_KEY, quote.movie_id],
      });
    },
  });

  return {
    user,
    locale,
    t,
    likeOrDislike,
  };
}
