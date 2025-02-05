import React from "react";
import { Button, LangDropdown } from "@/components";
import Link from "next/link";
import useHeaderState from "./useHeaderState";

const Header = () => {
  const { t } = useHeaderState();

  return (
    <nav className="w-full flex justify-between items-center bg-background-dark text-white py-4 px-8 z-30">
      <Link href={"/"}>
        <h1 className="text-sm font-bold text-text-light">MOVIE QUOTES</h1>
      </Link>
      <div className="flex gap-10">
        <LangDropdown />
        <div className="flex items-center gap-4">
          <Button>{t("signup")}</Button>
          <Button variant="dark">{t("login")}</Button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
