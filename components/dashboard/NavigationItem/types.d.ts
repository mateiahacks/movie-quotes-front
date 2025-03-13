import React from "react";

export type NavigationItemProps = {
  icon: React.ReactNode;
  content: string;
  navigateTo: string;
  onClick?: () => void;
};
