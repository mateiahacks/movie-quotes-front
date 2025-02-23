import React from "react";
import { Button, DashboardSidebar, LangDropdown, MenuIcon } from "@/components";
import Link from "next/link";
import useHeader from "./useHeader";
import { cn } from "@/helpers";

const Header = () => {
  const {
    isActive,
    t,
    user,
    logout,
    sidebarRef,
    showSidebar,
    toggleShowSidebar,
  } = useHeader();

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full flex justify-between items-center text-white py-4 px-4 md:px-8 z-30",
        !isActive("/") && "bg-dark-blue"
      )}
    >
      <Link href={"/"} className="hidden md:block">
        <h2 className="text-sm font-bold text-text-light">MOVIE QUOTES</h2>
      </Link>
      <MenuIcon className="block md:hidden" onClick={toggleShowSidebar} />
      {showSidebar && (
        <div
          className="absolute left-0 top-0 bg-background-dark pl-12 pr-32 py-10 pb-52 rounded-r-lg"
          ref={sidebarRef}
        >
          <DashboardSidebar />
        </div>
      )}
      <div className="flex gap-10">
        <LangDropdown />
        {!user && (
          <div className="flex items-center gap-2 md:gap-4">
            <Link href={"/register"}>
              <Button>{t("signup")}</Button>
            </Link>
            <Link href={"/login"}>
              <Button variant="dark">{t("login")}</Button>
            </Link>
          </div>
        )}
        {user && (
          <Button variant="dark" onClick={logout}>
            {t("logout")}
          </Button>
        )}
      </div>
    </nav>
  );
};

export default Header;
