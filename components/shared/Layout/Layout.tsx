import React from "react";
import { Footer, Header } from "@/components";
import { LayoutProps } from "./types";
import { cn } from "@/helpers";
import { useRouter } from "next/router";

const Layout: React.FC<LayoutProps> = ({ children, className }) => {
  const { pathname } = useRouter();
  return (
    <main className={cn(className, "min-h-screen relative overflow-x-hidden")}>
      {pathname !== "/403" && pathname !== "/404" && <Header />}
      {children}
      {pathname === "/" && <Footer />}
    </main>
  );
};

export default Layout;
