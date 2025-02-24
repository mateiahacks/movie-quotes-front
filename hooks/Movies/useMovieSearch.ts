import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { ChangeEvent } from "react";

export default function useMovieSearch() {
  const searchParams = useSearchParams();
  const { pathname, push } = useRouter();

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    push(`${pathname}?title=${e.target.value}`);
  };

  return {
    word: searchParams.get("title"),
    handleSearch,
  };
}
