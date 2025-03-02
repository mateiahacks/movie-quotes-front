import { AuthContext } from "@/contexts";
import { useRouter } from "next/router";
import { useContext } from "react";

export default function useQuoteView() {
  const { user } = useContext(AuthContext);
  const { locale } = useRouter();

  return {
    user,
    locale,
  };
}
