import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

export default function useInput(initialType: string) {
  const {
    formState: { errors },
    register,
  } = useFormContext();
  const { t } = useTranslation("landing");
  const [type, setType] = useState<string>(initialType);

  const togglePasswordVisibility = () => {
    setType((prev) => {
      return prev === "password" ? "text" : "password";
    });
  };

  return {
    errors,
    register,
    togglePasswordVisibility,
    type,
    t,
  };
}
