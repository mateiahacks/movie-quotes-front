import {
  GET_MOVIE_QUERY_KEY,
  GET_MOVIES_QUERY_KEY,
  GET_QOUTES_QUERY_KEY,
} from "@/config";
import { AuthContext } from "@/contexts";
import { QuoteValidation } from "@/schemas";
import { createQuote, getMovies } from "@/services";
import { Movie } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "next-i18next";
import { ChangeEvent, useContext, useState } from "react";
import { useForm } from "react-hook-form";

export default function useQuoteForm(toggleShowForm: () => void) {
  const { t } = useTranslation("news-feed");
  const { user } = useContext(AuthContext);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const queryClient = useQueryClient();

  const formMethods = useForm({
    resolver: zodResolver(QuoteValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, register, setError } = formMethods;

  const { data: moviesRepsonse } = useQuery({
    queryFn: () => getMovies(""),
    queryKey: [GET_MOVIES_QUERY_KEY],
  });

  const { mutate: createOrUpdateQuote, isPending } = useMutation({
    mutationFn: (data: FormData) => createQuote(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GET_QOUTES_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [GET_MOVIE_QUERY_KEY] });
      toggleShowForm();
    },
  });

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
    selectedImage,
    setSelectedImage,
    handleUpload,
    movies: moviesRepsonse?.data ?? [],
    selectedMovie,
    setSelectedMovie,
    createOrUpdateQuote,
    isPending,
    setError,
  };
}
