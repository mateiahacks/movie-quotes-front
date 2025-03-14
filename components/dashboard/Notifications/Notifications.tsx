import React from "react";
import { NotificationItem } from "../NotificationItem";
import { Props } from "./types";

const Notifications: React.FC<Props> = ({ items, markAll, markOne }) => {
  return (
    <div className="flex flex-col gap-3 p-6 bg-black rounded-md absolute -right-36 md:-right-10 top-10 w-screen md:w-[40rem] max-h-[30rem] overflow-auto">
      <div className="w-full flex items-center justify-between">
        <h2 className="font-bold text-2xl">Notifications</h2>
        <p className="underline cursor-pointer" onClick={markAll}>
          Mark as all read
        </p>
      </div>
      {items.length > 0 ? (
        <div className="flex flex-col gap-3">
          {items.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              mark={() => markOne(notification.id)}
            />
          ))}
        </div>
      ) : (
        <h1 className="text-text-gray mt-5">No notifications</h1>
      )}
    </div>
  );
};

export default Notifications;
