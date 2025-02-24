import { GET_MOVIES_QUERY_KEY } from "@/config";
import { getMovies } from "@/services";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "next-i18next";
import useMovieSearch from "./useMovieSearch";
import useToggle from "../useToggle";

export default function useMovies() {
  const { t } = useTranslation("movies");
  const { word } = useMovieSearch();
  const [showMovieForm, toggleShowMovieForm] = useToggle(false);

  const { data: response } = useQuery({
    queryFn: () => getMovies(word ?? ""),
    queryKey: [GET_MOVIES_QUERY_KEY, word],
  });

  return {
    t,
    movies: response?.data ?? [],
    showMovieForm,
    toggleShowMovieForm,
  };
}
