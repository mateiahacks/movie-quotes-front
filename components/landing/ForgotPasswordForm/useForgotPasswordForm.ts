import { ForgotPasswordValidation } from "@/schemas";
import { forgotPassword } from "@/services";
import { ForgotPasswordFormFields } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";

type ErrorKey = "email" | "root" | `root.${string}`;

export default function useForgotPasswordForm() {
  const { t } = useTranslation("landing");
  const { locale } = useRouter();

  const formMethods = useForm<ForgotPasswordFormFields>({
    resolver: zodResolver(ForgotPasswordValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, reset, setError } = formMethods;

  const {
    mutate: sendResetLink,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: (data: ForgotPasswordFormFields) => forgotPassword(data),
    onSuccess: () => {
      reset();
    },
    onError: (error: AxiosError<{ errors: Record<string, never> }>) => {
      if (!error.response?.data?.errors) {
        return;
      }
      const errors = error.response?.data.errors;
      Object.entries(errors).forEach(([key, message]) =>
        setError(key as ErrorKey, {
          type: "manual",
          message: message[0][locale ? locale : "en"],
        })
      );
    },
  });

  return {
    t,
    formMethods,
    handleSubmit,
    sendResetLink,
    isLoading: isPending,
    isSent: isSuccess,
  };
}
