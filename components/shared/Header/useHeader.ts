import { usePathname } from "next/navigation";
import { useTranslation } from "next-i18next";
import { useContext, useRef, useState } from "react";
import { AuthContext } from "@/contexts";
import { useClickAway, useQuoteSearch, useToggle } from "@/hooks";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { GET_NOTIFICATIONS_QUERY_KEY } from "@/config";
import { getNotifications, markAllRead, markOneRead } from "@/services";

export default function useHeaderState() {
  const pathname = usePathname();
  const { t } = useTranslation("landing");
  const { user, logout } = useContext(AuthContext);
  const [showSidebar, toggleShowSidebar] = useToggle(false);
  const [showPostFilter, toggleShowPostFilter] = useToggle(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const sidebarRef = useRef(null);
  const postFilterRef = useRef(null);
  const notificationsRef = useRef(null);
  const bellIconRef = useRef(null);

  const queryClient = useQueryClient();

  const { handleSearch } = useQuoteSearch();

  const toggleShowNotifications = (e: MouseEvent | TouchEvent) => {
    console.log(e.target);
    setShowNotifications((prev) => !prev);
  };

  useClickAway(sidebarRef, toggleShowSidebar);
  useClickAway(postFilterRef, toggleShowPostFilter);
  useClickAway(notificationsRef, toggleShowNotifications, bellIconRef);

  const { data: notificationsResponse } = useQuery({
    queryFn: getNotifications,
    queryKey: [GET_NOTIFICATIONS_QUERY_KEY, user],
  });

  const { mutate: markOne } = useMutation({
    mutationFn: (id: number) => markOneRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GET_NOTIFICATIONS_QUERY_KEY, user],
      });
    },
  });

  const { mutate: markAll } = useMutation({
    mutationFn: markAllRead,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GET_NOTIFICATIONS_QUERY_KEY, user],
      });
    },
  });

  const unseenNotificationsCount =
    notificationsResponse?.data.filter((e) => !e.seen).length ?? 0;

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
    bellIconRef,
    toggleShowNotifications,
    unseenNotificationsCount,
    markOne,
    markAll,
    notifications: notificationsResponse?.data
      ? notificationsResponse.data
      : [],
  };
}
