import {
  GET_MOVIE_QUERY_KEY,
  GET_MOVIES_QUERY_KEY,
  GET_QOUTES_QUERY_KEY,
} from "@/config";
import { AuthContext } from "@/contexts";
import { QuoteValidation } from "@/schemas";
import { createQuote, getMovies, updateQuote } from "@/services";
import { Movie, Quote } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { ChangeEvent, useContext, useState } from "react";
import { useForm } from "react-hook-form";

type SingleFormField = "content_en" | "content_ka";

export default function useQuoteForm(
  toggleShowForm: () => void,
  quote?: Quote
) {
  const { t } = useTranslation("news-feed");
  const { user } = useContext(AuthContext);
  const [selectedImage, setSelectedImage] = useState(quote ? quote.image : "");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(
    quote ? quote.movie : null
  );

  const { locale } = useRouter();

  const queryClient = useQueryClient();

  const formMethods = useForm({
    resolver: zodResolver(QuoteValidation),
    mode: "all",
    reValidateMode: "onChange",
    defaultValues: quote
      ? {
          content_en: quote.content.en,
          content_ka: quote.content.ka,
        }
      : {},
  });

  const { handleSubmit, register, setError } = formMethods;

  const { data: moviesRepsonse } = useQuery({
    queryFn: () => getMovies(""),
    queryKey: [GET_MOVIES_QUERY_KEY],
  });

  const { mutate: createOrUpdateQuote, isPending } = useMutation({
    mutationFn: (data: FormData) =>
      quote ? updateQuote(quote.id, data) : createQuote(data),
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
    register(event.target.name as SingleFormField).onChange(event);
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
    locale,
  };
}
