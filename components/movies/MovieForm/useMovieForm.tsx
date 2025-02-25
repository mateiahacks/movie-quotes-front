import { AuthContext } from "@/contexts";
import { MovieValidation } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChangeEvent, useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

export default function useMovieForm() {
  const { t } = useTranslation("movies");
  const { user } = useContext(AuthContext);
  const [selectedImage, setSelectedImage] = useState("");

  const formMethods = useForm({
    resolver: zodResolver(MovieValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, register } = formMethods;

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) {
      return;
    }
    register(event.target.name).onChange(event);
    const file = event?.target.files[0];
    setSelectedImage(URL.createObjectURL(file));
  };

  return {
    t,
    user,
    formMethods,
    handleSubmit,
    handleUpload,
    setSelectedImage,
    selectedImage,
  };
}
