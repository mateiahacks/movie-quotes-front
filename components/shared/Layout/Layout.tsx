import React from "react";
import { Footer, Header } from "@/components";
import { LayoutProps } from "./types";
import { cn } from "@/helpers";

const Layout: React.FC<LayoutProps> = ({ children, className }) => {
  return (
    <main className={cn(className, "min-h-screen relative")}>
      <Header />
      {children}
      <Footer />
    </main>
  );
};

export default Layout;
