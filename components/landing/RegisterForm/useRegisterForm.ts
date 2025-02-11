import { useTranslation } from "next-i18next";
import { useForm } from "react-hook-form";

export default function useRegisterForm() {
  const { t } = useTranslation("landing");

  const formMethods = useForm({
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit } = formMethods;

  return {
    t,
    formMethods,
    handleSubmit,
  };
}
