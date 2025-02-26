import { GET_MOVIE_QUERY_KEY } from "@/config";
import { getMovie } from "@/services";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";

export default function useMovie() {
  const { query, locale } = useRouter();

  const { data: response } = useQuery({
    queryFn: () => getMovie(Number(query.id)),
    queryKey: [GET_MOVIE_QUERY_KEY],
  });

  return {
    query,
    movie: response?.data,
    locale: locale ?? "en",
  };
}
