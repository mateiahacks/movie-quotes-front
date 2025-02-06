import { changeLanguage } from "@/helpers";
import { useClickAway, useToggle } from "@/hooks";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

export default function useLangDropdown() {
  const [isOpen, toggleIsOpen] = useToggle(false);
  const { i18n } = useTranslation();
  const ref = useRef(null);
  useClickAway(ref, toggleIsOpen);

  return {
    isOpen,
    toggleIsOpen,
    ref,
    currentLanguage: i18n.language,
    changeLanguage: (lang: string) => {
      toggleIsOpen();
      changeLanguage(lang);
    },
  };
}
