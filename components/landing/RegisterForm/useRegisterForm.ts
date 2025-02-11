import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";

export default function useRegisterForm() {
  const { t } = useTranslation("landing");
  const { push } = useRouter();

  const formMethods = useForm({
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
