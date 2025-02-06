import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function useHeaderState() {
  const { t } = useTranslation();
  const pathname = usePathname();

  return {
    t,
    isActive: (path: string) => pathname === path,
  };
}
