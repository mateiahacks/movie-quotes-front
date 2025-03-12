import { GET_MOVIE_QUERY_KEY } from "@/config";
import { deleteMovie, getMovie } from "@/services";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import useToggle from "../useToggle";

export default function useMovie() {
  const { query, locale, push } = useRouter();
  const { t } = useTranslation("movies");
  const [showEditForm, toggleShowEditForm] = useToggle(false);
  const [showCreateQuoteForm, toggleShowCreateQuoteForm] = useToggle(false);

  const { data: response, isLoading } = useQuery({
    queryFn: () => getMovie(Number(query.id)),
    queryKey: [GET_MOVIE_QUERY_KEY],
    retry: false,
  });

  const { mutate, isPending: isDeleting } = useMutation({
    mutationFn: () => deleteMovie(Number(query.id)),
    onSuccess: () => {
      push("/dashboard/movies");
    },
  });

  return {
    query,
    movie: response?.data,
    locale: locale ?? "en",
    deleteMovie: mutate,
    isDeleting,
    t,
    showEditForm,
    toggleShowEditForm,
    showCreateQuoteForm,
    toggleShowCreateQuoteForm,
    isLoading: isLoading || !query.id,
  };
}
