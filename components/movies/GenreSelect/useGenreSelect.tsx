import { useClickAway, useToggle } from "@/hooks";
import { useRouter } from "next/router";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

export default function useGenreSelect() {
  const { locale } = useRouter();
  const [showDropdown, toggleShowDropdown] = useToggle(false);
  const ref = useRef(null);
  const { t } = useTranslation("movies");
  useClickAway(ref, toggleShowDropdown);

  return {
    locale,
    showDropdown,
    toggleShowDropdown,
    ref,
    t,
  };
}
