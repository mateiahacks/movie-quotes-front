import React from "react";

export type AuthMessageProps = {
  icon: React.ReactNode;
  title: string;
  content: string;
  buttonContent?: string;
  navigateTo: string;
};
