import { ResetPasswordValidation } from "@/schemas";
import { resetPassword } from "@/services";
import { ResetPasswordDto, ResetPasswordFormFields } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useTranslation } from "next-i18next";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";

type ErrorKey =
  | "password"
  | "password_confirmation"
  | "root"
  | `root.${string}`;

export default function useResetPasswordForm() {
  const { t } = useTranslation("landing");

  const { locale } = useRouter();

  const params = useSearchParams();

  const formMethods = useForm<ResetPasswordFormFields>({
    resolver: zodResolver(ResetPasswordValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, setError } = formMethods;

  const mutatioMethods = useMutation({
    mutationFn: (data: ResetPasswordDto) => resetPassword(data),
    onError: (error: AxiosError<{ errors: Record<string, never> }>) => {
      if (!error.response?.data?.errors) {
        return;
      }
      const errors = error.response?.data.errors;
      Object.entries(errors).forEach(([key, message]) =>
        setError(key as ErrorKey, {
          type: "manual",
          message: message[locale ? locale : ""],
        })
      );
    },
  });

  return {
    t,
    formMethods,
    handleSubmit,
    reset: mutatioMethods.mutate,
    isLoading: mutatioMethods.isPending,
    isSuccess: mutatioMethods.isSuccess,
    isError: mutatioMethods.isError,
    email: params.get("email"),
    token: params.get("token"),
  };
}
