import { GET_MOVIES_QUERY_KEY } from "@/config";
import { getMovies } from "@/services";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "next-i18next";

export default function useMovies() {
  const { t } = useTranslation("movies");

  const { data: response } = useQuery({
    queryFn: getMovies,
    queryKey: [GET_MOVIES_QUERY_KEY],
  });

  return {
    t,
    movies: response?.data ?? [],
  };
}
