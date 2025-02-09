import { useClickAway, useToggle } from "@/hooks";
import { useRouter } from "next/router";
import { useRef } from "react";

export default function useLangDropdown() {
  const [isOpen, toggleIsOpen] = useToggle(false);
  const { locale, push, pathname, query } = useRouter();
  const ref = useRef(null);
  useClickAway(ref, toggleIsOpen);

  const changeLanguage = (locale: string) => {
    push({ pathname, query }, "", { locale });
    toggleIsOpen();
  };

  return {
    isOpen,
    toggleIsOpen,
    ref,
    currentLanguage: locale,
    changeLanguage,
  };
}
