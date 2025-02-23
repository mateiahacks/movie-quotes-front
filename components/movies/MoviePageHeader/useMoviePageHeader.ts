import { useClickAway, useToggle } from "@/hooks";
import { useRouter } from "next/router";
import { useRef } from "react";

export default function useMoviePageHeader() {
  const [showSearch, toggleShowSearch] = useToggle(false);
  const ref = useRef(null);
  const { push } = useRouter();
  useClickAway(ref, () => {
    toggleShowSearch();
    push("/dashboard/movies");
  });

  return {
    showSearch,
    toggleShowSearch,
    ref,
  };
}
