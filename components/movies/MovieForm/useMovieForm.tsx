import {
  GET_GENRES_QUERY_KEY,
  GET_MOVIE_QUERY_KEY,
  GET_MOVIES_QUERY_KEY,
} from "@/config";
import { AuthContext } from "@/contexts";
import { MovieValidation } from "@/schemas";
import { createMovie, getGenres, updateMovie } from "@/services";
import { Genre, Movie } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChangeEvent, useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

type SingleFormField =
  | "title_en"
  | "title_ka"
  | "release_date"
  | "director_en"
  | "director_ka"
  | "description_en"
  | "description_ka";

export default function useMovieForm(
  toggleShowForm: () => void,
  movie?: Movie
) {
  const { t } = useTranslation("movies");
  const { user } = useContext(AuthContext);
  const [selectedImage, setSelectedImage] = useState(movie ? movie.image : "");
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>(
    movie ? movie.genres : []
  );
  const queryClient = useQueryClient();

  const formMethods = useForm({
    resolver: zodResolver(MovieValidation),
    mode: "all",
    reValidateMode: "onChange",
    defaultValues: movie
      ? {
          title_en: movie.title.en,
          title_ka: movie.title.ka,
          release_date: movie.release_date,
          director_en: movie.director.ka,
          director_ka: movie.director.ka,
          description_en: movie.description.en,
          description_ka: movie.description.ka,
        }
      : {},
  });

  const { data: genresResponse } = useQuery({
    queryFn: getGenres,
    queryKey: [GET_GENRES_QUERY_KEY],
  });

  const { handleSubmit, register } = formMethods;

  const { isPending, mutate } = useMutation({
    mutationFn: (data: FormData) =>
      movie ? updateMovie(movie.id, data) : createMovie(data),
    onSuccess: () => {
      if (movie) {
        queryClient.invalidateQueries({ queryKey: [GET_MOVIE_QUERY_KEY] });
      }
      queryClient.invalidateQueries({ queryKey: [GET_MOVIES_QUERY_KEY] });
      toggleShowForm();
    },
  });

  const handleGenreSelect = (newGenre: Genre) => {
    setSelectedGenres((prev) => {
      if (prev.find((e) => e.id === newGenre.id)) {
        return prev;
      }
      return [...prev, newGenre];
    });
  };

  const handleGenreRemove = (genre: Genre) => {
    setSelectedGenres((prev) => {
      return prev.filter((e) => e.id !== genre.id);
    });
  };

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) {
      return;
    }
    register(event.target.name as SingleFormField).onChange(event);
    const file = event?.target.files[0];
    setSelectedImage(URL.createObjectURL(file));
  };

  return {
    t,
    user,
    formMethods,
    handleSubmit,
    handleUpload,
    setSelectedImage,
    selectedImage,
    handleGenreSelect,
    handleGenreRemove,
    selectedGenres,
    createMovie: mutate,
    isLoading: isPending,
    genres: genresResponse?.data ?? [],
  };
}
