import { useClickAway, useToggle } from "@/hooks";
import { useRouter } from "next/router";
import { useRef } from "react";

export default function useQuoteListing() {
  const { locale } = useRouter();
  const [showPopup, toggleShowPopup] = useToggle(false);
  const popupRef = useRef(null);

  useClickAway(popupRef, toggleShowPopup);

  return {
    locale,
    showPopup,
    toggleShowPopup,
    popupRef,
  };
}
