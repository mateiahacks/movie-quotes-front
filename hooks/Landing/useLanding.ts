import { useTranslation } from "react-i18next";

export default function useLanding() {
  const { t } = useTranslation();

  return {
    t,
  };
}
