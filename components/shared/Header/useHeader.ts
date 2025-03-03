import { usePathname } from "next/navigation";
import { useTranslation } from "next-i18next";
import { useContext, useRef } from "react";
import { AuthContext } from "@/contexts";
import { useClickAway, useQuoteSearch, useToggle } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { GET_NOTIFICATIONS_QUERY_KEY } from "@/config";
import { getNotifications } from "@/services";

export default function useHeaderState() {
  const pathname = usePathname();
  const { t } = useTranslation("landing");
  const { user, logout } = useContext(AuthContext);
  const [showSidebar, toggleShowSidebar] = useToggle(false);
  const [showPostFilter, toggleShowPostFilter] = useToggle(false);
  const [showNotifications, toggleShowNotifications] = useToggle(false);
  const sidebarRef = useRef(null);
  const postFilterRef = useRef(null);
  const notificationsRef = useRef(null);

  const { handleSearch } = useQuoteSearch();

  useClickAway(sidebarRef, toggleShowSidebar);
  useClickAway(postFilterRef, toggleShowPostFilter);
  useClickAway(notificationsRef, toggleShowNotifications);

  const { data: notificationsResponse } = useQuery({
    queryFn: getNotifications,
    queryKey: [GET_NOTIFICATIONS_QUERY_KEY],
  });

  const unseenNotificationsCount = notificationsResponse?.data.filter(
    (e) => !e.seen
  ).length;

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
    showNotifications,
    notificationsRef,
    toggleShowNotifications,
    unseenNotificationsCount,
    notifications: notificationsResponse?.data
      ? notificationsResponse.data
      : [],
  };
}
