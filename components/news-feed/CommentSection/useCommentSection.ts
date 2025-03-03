import { AuthContext } from "@/contexts";
import {
  ChangeEvent,
  FormEvent,
  FormEventHandler,
  useContext,
  useState,
} from "react";
import { useTranslation } from "next-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postComment } from "@/services";
import { GET_MOVIE_QUERY_KEY, GET_QOUTES_QUERY_KEY } from "@/config";

export default function useCommentSection(quoteId: number) {
  const { user } = useContext(AuthContext);
  const { t } = useTranslation("news-feed");
  const [comment, setComment] = useState("");

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: () => postComment(quoteId, comment),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GET_QOUTES_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [GET_MOVIE_QUERY_KEY] });
      setComment("");
    },
  });

  const onSubmit: FormEventHandler = (e: FormEvent<Element>) => {
    e.preventDefault();
    if (!comment) {
      return;
    }
    mutate();
  };

  return {
    user,
    t,
    comment,
    handleChange: (e: ChangeEvent<HTMLInputElement>) =>
      setComment(e.target.value),

    onSubmit,
  };
}
