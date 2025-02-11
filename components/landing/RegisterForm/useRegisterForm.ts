import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { RegisterValidation } from "@/schemas";
import { RegisterFormFields } from "@/types";

export default function useRegisterForm() {
  const { t } = useTranslation("landing");
  const { push } = useRouter();

  const formMethods = useForm<RegisterFormFields>({
    resolver: zodResolver(RegisterValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit } = formMethods;

  return {
    t,
    formMethods,
    handleSubmit,
    push,
  };
}
