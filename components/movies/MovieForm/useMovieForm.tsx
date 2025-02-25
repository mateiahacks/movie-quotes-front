import { GET_GENRES_QUERY_KEY } from "@/config";
import { AuthContext } from "@/contexts";
import { MovieValidation } from "@/schemas";
import { createMovie, getGenres } from "@/services";
import { Genre } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ChangeEvent, useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

export default function useMovieForm(toggleShowForm: () => void) {
  const { t } = useTranslation("movies");
  const { user } = useContext(AuthContext);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);

  const formMethods = useForm({
    resolver: zodResolver(MovieValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { data: genresResponse } = useQuery({
    queryFn: getGenres,
    queryKey: [GET_GENRES_QUERY_KEY],
  });

  const { handleSubmit, register } = formMethods;

  const { isPending, mutate } = useMutation({
    mutationFn: (data: FormData) => createMovie(data),
    onSuccess: () => {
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
    register(event.target.name).onChange(event);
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
