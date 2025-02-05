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
    changeLanguage: i18n.changeLanguage,
    currentLanguage: i18n.language,
  };
}
