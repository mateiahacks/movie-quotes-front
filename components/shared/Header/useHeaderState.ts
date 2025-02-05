import { useTranslation } from "react-i18next";

export default function useHeaderState() {
  const { t } = useTranslation();

  return {
    t,
  };
}
