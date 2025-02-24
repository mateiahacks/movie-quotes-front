import { AuthContext } from "@/contexts";
import { MovieValidation } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

export default function useMovieForm() {
  const { t } = useTranslation("movies");
  const { user } = useContext(AuthContext);

  const formMethods = useForm({
    resolver: zodResolver(MovieValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit } = formMethods;

  return {
    t,
    user,
    formMethods,
    handleSubmit,
  };
}
