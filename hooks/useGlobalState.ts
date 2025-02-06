import { useEffect } from "react";
import Cookies from "js-cookie";
import { changeLanguage } from "@/helpers";

export default function useGlobalState() {
  useEffect(() => {
    const savedLang = Cookies.get("language") || "en";
    changeLanguage(savedLang);
  }, []);
}
