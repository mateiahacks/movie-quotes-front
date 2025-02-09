import { useTranslation } from "next-i18next";

export default function useLanding() {
  const { t } = useTranslation("landing");

  return {
    t,
  };
}
