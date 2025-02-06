import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enLang from "./locales/en.json";
import kaLang from "./locales/ka.json";
import Cookies from "js-cookie";

const resources = {
  en: {
    translation: enLang,
  },
  ka: {
    translation: kaLang,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export const changeLanguage = (lang: string) => {
  Cookies.set("language", lang, { expires: 7 });
  i18n.changeLanguage(lang);
};

export default i18n;
