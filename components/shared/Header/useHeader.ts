import { usePathname } from "next/navigation";
import { useTranslation } from "next-i18next";

export default function useHeaderState() {
  const pathname = usePathname();
  const { t } = useTranslation("landing");

  return {
    isActive: (path: string) => pathname === path,
    t,
  };
}
