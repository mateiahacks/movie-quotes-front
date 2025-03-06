import React from "react";
import { DashboardLayoutProps } from "./types";
import { DashboardSidebar } from "../DashboardSidebar";
import useDashboard from "./useDashboard";
import Page403 from "@/pages/403";

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, isFetching } = useDashboard();

  if (isFetching) {
    return null;
  }

  return user ? (
    <div className="flex w-full min-h-[100vh] bg-[#191725] text-white">
      <div className="md:fixed hidden md:block w-1/6 mt-20 z-10">
        <DashboardSidebar />
      </div>
      <div className="w-5/6 mt-20">{children}</div>
    </div>
  ) : (
    <Page403 />
  );
};

export default DashboardLayout;
