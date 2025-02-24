import { AuthContext } from "@/contexts";
import { LoginValidation } from "@/schemas";
import { login } from "@/services";
import { LoginFormFields } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useContext } from "react";
import { useForm } from "react-hook-form";

export default function useLoginForm() {
  const { t } = useTranslation("landing");
  const { push } = useRouter();
  const { storeUser } = useContext(AuthContext);

  const formMethods = useForm<LoginFormFields>({
    resolver: zodResolver(LoginValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { setError, handleSubmit } = formMethods;

  const mutationMethods = useMutation({
    mutationFn: (data: LoginFormFields) => login(data),
    onSuccess: (res) => {
      storeUser(res.data);
      push("/dashboard/news-feed");
    },
    onError: (error: AxiosError) => {
      if (error.status === 401 || error.status === 422) {
        setError("password", {
          type: "manual",
          message: t("Invalid credentials"),
        });
      }
    },
  });

  return {
    t,
    formMethods,
    handleSubmit,
    mutationMethods,
    loginUser: mutationMethods.mutate,
    isLoading: mutationMethods.isPending,
    push,
  };
}
