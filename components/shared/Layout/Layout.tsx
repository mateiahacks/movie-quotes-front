import React from "react";
import { Footer, Header } from "@/components";
import { LayoutProps } from "./types";

const Layout: React.FC<LayoutProps> = ({ children, className }) => {
  return (
    <main className={className}>
      <Header />
      {children}
      <Footer />
    </main>
  );
};

export default Layout;
