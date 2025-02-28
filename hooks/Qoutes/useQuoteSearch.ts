import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { ChangeEvent } from "react";

export default function useQuoteSearch() {
  const searchParams = useSearchParams();
  const { push, pathname } = useRouter();

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const typed = e.target.value;
    if (typed.startsWith("@")) {
      push(`${pathname}?movie=${typed.split("@")[1]}`);
    }
    if (typed.startsWith("#")) {
      push(`${pathname}?quote=${typed.split("#")[1]}`);
    }
  };

  return {
    handleSearch,
    movie: searchParams.get("movie"),
    quote: searchParams.get("quote"),
  };
}
