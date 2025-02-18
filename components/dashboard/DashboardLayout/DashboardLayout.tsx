import React from "react";
import { DashboardLayoutProps } from "./types";
import { DashboardSidebar } from "../DashboardSidebar";

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="flex w-full">
      <div className="w-1/4 mt-20">
        <DashboardSidebar />
      </div>
      <div className="w-3/4 mt-20">{children}</div>
    </div>
  );
};

export default DashboardLayout;
