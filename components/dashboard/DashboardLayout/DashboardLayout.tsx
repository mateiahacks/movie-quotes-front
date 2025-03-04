import React from "react";
import { DashboardLayoutProps } from "./types";
import { DashboardSidebar } from "../DashboardSidebar";
import useDashboard from "./useDashboard";

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user } = useDashboard();

  return (
    user && (
      <div className="flex w-full min-h-[100vh] bg-[#191725] text-white">
        <div className="md:fixed hidden md:block w-1/6 mt-20 z-10">
          <DashboardSidebar />
        </div>
        <div className="w-5/6 mt-20">{children}</div>
      </div>
    )
  );
};

export default DashboardLayout;
