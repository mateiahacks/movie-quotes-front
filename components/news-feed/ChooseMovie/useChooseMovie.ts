import { useClickAway, useToggle } from "@/hooks";
import { useRouter } from "next/router";
import { useRef } from "react";
import { useFormContext } from "react-hook-form";

export default function useChooseMovie() {
  const { locale } = useRouter();
  const [showDropdown, toggleShowDropdown] = useToggle(false);
  const ref = useRef(null);
  const {
    formState: { errors },
  } = useFormContext();

  useClickAway(ref, toggleShowDropdown);

  return {
    locale: locale ?? "en",
    ref,
    showDropdown,
    toggleShowDropdown,
    hasError: errors["movie"],
  };
}
