import React from "react";
import { Header } from "@/components";
import { LayoutProps } from "./types";

const Layout: React.FC<LayoutProps> = ({ children, className }) => {
  return (
    <main className={className}>
      <Header />
      {children}
    </main>
  );
};

export default Layout;
