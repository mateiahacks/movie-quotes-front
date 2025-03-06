import { GET_NOTIFICATIONS_QUERY_KEY, GET_QOUTES_QUERY_KEY } from "@/config";
import { AuthContext } from "@/contexts";
import { usePusher } from "@/hooks";
import { useQueryClient } from "@tanstack/react-query";
import { useContext, useEffect } from "react";

export default function useDashboard() {
  const { user, isFetching } = useContext(AuthContext);
  const queryClient = useQueryClient();
  usePusher();

  useEffect(() => {
    const postChannel = window.Echo.private("post-updated");
    postChannel.listen("PostUpdated", function () {
      queryClient.invalidateQueries({
        queryKey: [GET_QOUTES_QUERY_KEY],
      });
    });

    return () => {
      postChannel.stopListening(`PostUpdated`);
    };
  }, [queryClient]);

  useEffect(() => {
    const notificationChannel = window.Echo.private(
      `notification-updated.${user?.id}`
    );

    notificationChannel.listen("NotificationUpdated", function () {
      queryClient.invalidateQueries({
        queryKey: [GET_NOTIFICATIONS_QUERY_KEY],
      });
    });

    return () => {
      notificationChannel.stopListening(`NotificationUpdated.${user?.id}`);
    };
  }, [user, queryClient]);

  return {
    user,
    isFetching,
  };
}
