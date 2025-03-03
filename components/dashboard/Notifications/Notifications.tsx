import { Notification } from "@/types";
import React from "react";
import { NotificationItem } from "../NotificationItem";

const Notifications: React.FC<{ items: Notification[] }> = ({ items }) => {
  return (
    items.length > 0 && (
      <div className="flex flex-col gap-3 p-6 bg-black rounded-md absolute -right-16 md:-right-10 top-10 w-screen md:w-[40rem] max-h-[50rem] overflow-auto">
        <div className="w-full flex items-center justify-between">
          <h2 className="font-bold text-2xl">Notifications</h2>
          <p className="underline cursor-pointer">Mark as all read</p>
        </div>
        <div className="flex flex-col gap-3">
          {items.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
            />
          ))}
        </div>
      </div>
    )
  );
};

export default Notifications;
