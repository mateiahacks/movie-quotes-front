import { usePathname } from "next/navigation";
import { useTranslation } from "next-i18next";
import { useContext, useRef } from "react";
import { AuthContext } from "@/contexts";
import { useClickAway, useQuoteSearch, useToggle } from "@/hooks";

export default function useHeaderState() {
  const pathname = usePathname();
  const { t } = useTranslation("landing");
  const { user, logout } = useContext(AuthContext);
  const [showSidebar, toggleShowSidebar] = useToggle(false);
  const [showPostFilter, toggleShowPostFilter] = useToggle(false);
  const sidebarRef = useRef(null);
  const postFilterRef = useRef(null);

  const { handleSearch } = useQuoteSearch();

  useClickAway(sidebarRef, toggleShowSidebar);
  useClickAway(postFilterRef, toggleShowPostFilter);

  return {
    isActive: (path: string) => pathname === path,
    t,
    user,
    logout,
    showSidebar,
    toggleShowSidebar,
    sidebarRef,
    postFilterRef,
    showPostFilter,
    toggleShowPostFilter,
    handleSearch,
  };
}
