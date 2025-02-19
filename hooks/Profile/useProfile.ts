import { useTranslation } from "next-i18next";

export default function useProfile() {
  const { t } = useTranslation("profile");

  return {
    t,
  };
}
