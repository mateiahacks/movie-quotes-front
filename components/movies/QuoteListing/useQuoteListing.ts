import { GET_MOVIE_QUERY_KEY } from "@/config";
import { useClickAway, useToggle } from "@/hooks";
import { deleteQuote } from "@/services";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useRef } from "react";
import { useTranslation } from "next-i18next";

export default function useQuoteListing() {
  const { locale } = useRouter();
  const { t } = useTranslation("movies");
  const [showPopup, toggleShowPopup] = useToggle(false);
  const [showEditForm, toggleShowEditForm] = useToggle(false);
  const [showView, toggleShowView] = useToggle(false);
  const popupRef = useRef(null);
  const queryClient = useQueryClient();

  useClickAway(popupRef, toggleShowPopup);

  const { mutate: mutateDelete, isPending: isDeleting } = useMutation({
    mutationFn: (id: number) => deleteQuote(id),
    onSuccess: () => {
      toggleShowPopup();
      queryClient.invalidateQueries({ queryKey: [GET_MOVIE_QUERY_KEY] });
    },
  });

  return {
    locale,
    showPopup,
    toggleShowPopup,
    popupRef,
    deleteQuote: mutateDelete,
    isDeleting,
    showEditForm,
    toggleShowEditForm,
    showView,
    toggleShowView,
    t,
  };
}
