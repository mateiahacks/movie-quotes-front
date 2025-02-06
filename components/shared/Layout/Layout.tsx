import React from "react";
import { Footer, Header } from "@/components";
import { LayoutProps } from "./types";
import useGlobalState from "@/hooks/useGlobalState";

const Layout: React.FC<LayoutProps> = ({ children, className }) => {
  useGlobalState();

  return (
    <main className={className}>
      <Header />
      {children}
      <Footer />
    </main>
  );
};

export default Layout;
