import { useClickAway, useToggle } from "@/hooks";
import { useRouter } from "next/router";
import { useRef } from "react";

export default function useGenreSelect() {
  const { locale } = useRouter();
  const [showDropdown, toggleShowDropdown] = useToggle(false);
  const ref = useRef(null);
  useClickAway(ref, toggleShowDropdown);

  return {
    locale,
    showDropdown,
    toggleShowDropdown,
    ref,
  };
}
