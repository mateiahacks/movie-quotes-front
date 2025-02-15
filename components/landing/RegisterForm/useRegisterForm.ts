import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { RegisterValidation } from "@/schemas";
import { RegisterFormFields } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { register } from "@/services";
import { useContext } from "react";
import { AuthContext } from "@/contexts";

type ErrorKey =
  | "email"
  | "root"
  | `root.${string}`
  | "name"
  | "password"
  | "password_confirmation";

export default function useRegisterForm() {
  const { t } = useTranslation("landing");
  const { push, locale } = useRouter();
  const { storeUser } = useContext(AuthContext);

  const formMethods = useForm<RegisterFormFields>({
    resolver: zodResolver(RegisterValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, setError } = formMethods;

  const mutationMethods = useMutation({
    mutationFn: (data: RegisterFormFields) => register(data),
    onSuccess: (res) => {
      storeUser(res.data);
    },
    onError: (error: AxiosError<{ errors: Record<string, never> }>) => {
      if (!error.response?.data?.errors) {
        return;
      }
      const errors = error.response?.data.errors;
      Object.entries(errors).forEach(([key, message]) => {
        setError(key as ErrorKey, {
          type: "manual",
          message: message[0][locale ? locale : "en"],
        });
      });
    },
  });

  return {
    t,
    formMethods,
    handleSubmit,
    mutationMethods,
    registerUser: mutationMethods.mutate,
    isLoading: mutationMethods.isPending,
    isSuccess: mutationMethods.isSuccess,
    push,
  };
}
