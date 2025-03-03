import { QuoteIcon, RedHeart } from "@/components/icons";
import { cn, timeAgo } from "@/helpers";
import { Notification } from "@/types";
import Image from "next/image";
import React from "react";

const NotificationItem: React.FC<{ notification: Notification }> = ({
  notification,
}) => {
  return (
    <div
      key={notification.id}
      className="border rounded-md border-text-gray border-opacity-50 p-3 cursor-pointer flex items-center justify-between"
    >
      <div className="flex gap-5 font-medium">
        <Image
          alt="profile"
          className={cn(
            "rounded-full object-cover object-center w-14 h-14",
            !notification.seen && "border border-green-500"
          )}
          src={
            notification.sender.avatar
              ? notification.sender.avatar
              : "/images/default-avatar.png"
          }
          width={50}
          height={50}
        />
        <div>
          <p className="font-bold">{notification.sender.name}</p>
          <div className="flex gap-3 items-center">
            {notification.comment_id ? (
              <QuoteIcon className="w-4 h-4" />
            ) : (
              <RedHeart className="w-4 h-4" />
            )}
            <p className="mt-1">
              {notification.comment_id
                ? "Commented to your quote"
                : "Reacted to your quote"}
            </p>
          </div>
        </div>
      </div>
      <div className="text-right">
        <p>{timeAgo(notification.created_at)}</p>
        {!notification.seen && <p className="text-green-500">New</p>}
      </div>
    </div>
  );
};

export default NotificationItem;
