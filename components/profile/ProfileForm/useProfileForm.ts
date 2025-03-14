import { GET_USER_QUERY_KEY } from "@/config";
import { AuthContext } from "@/contexts";
import { toastSuccess } from "@/helpers/toast";
import { useIsMobile, useToggle } from "@/hooks";
import { UpdateProfileValidation } from "@/schemas";
import { updateProfile } from "@/services";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { ChangeEvent, SetStateAction, useContext, useState } from "react";
import { useForm } from "react-hook-form";

export default function useProfileForm() {
  const { t } = useTranslation(["profile", "landing"]);
  const { user } = useContext(AuthContext);
  const { locale } = useRouter();
  const [selectedAvatar, setSelectedAvatar] = useState("");
  const [editingName, setEditingName] = useState<boolean>(false);
  const [editingPassword, setEditingPassword] = useState<boolean>(false);
  const [showConfirmationModal, toggleShowConfirmationModal] = useToggle(false);
  const queryClient = useQueryClient();

  const isMobile = useIsMobile();

  const isSubmitable = editingName || editingPassword || selectedAvatar;

  const formMethods = useForm({
    resolver: zodResolver(UpdateProfileValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, register, setError, resetField, reset } = formMethods;

  const { isPending, mutate } = useMutation({
    mutationFn: (data: FormData) => updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GET_USER_QUERY_KEY],
      });
      setEditingName(false);
      setEditingPassword(false);
      setSelectedAvatar("");
      if (!(selectedAvatar && !editingName && !editingPassword)) {
        toggleShowConfirmationModal();
      }
      toastSuccess("Changes updated successfully");
      reset();
    },
    onError: (error: AxiosError<{ errors: Record<string, never> }>) => {
      if (!error.response?.data?.errors) {
        return;
      }
      const errors = error.response?.data.errors;
      Object.entries(errors).forEach(([key, message]) => {
        setError(key, {
          type: "manual",
          message: message[0][locale ? locale : "en"],
        });
      });
    },
  });

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) {
      return;
    }
    register(event.target.name).onChange(event);
    const file = event?.target.files[0];
    setSelectedAvatar(URL.createObjectURL(file));
  };

  return {
    t,
    user,
    handleUpload,
    selectedAvatar,
    formMethods,
    handleSubmit,
    editingName,
    setEditingName: (value: SetStateAction<boolean>) => {
      setEditingName(value);
      resetField("name");
    },
    setEditingPassword: (value: SetStateAction<boolean>) => {
      setEditingPassword(value);
      resetField("password");
      resetField("password_confirmation");
    },
    showConfirmationModal,
    toggleShowConfirmationModal,
    editingPassword,
    isSubmitable,
    update: mutate,
    isLoading: isPending,
    isMobile,
  };
}
