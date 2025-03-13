import React from "react";
import {
  BackArrow,
  BellIcon,
  Button,
  DashboardSidebar,
  LangDropdown,
  MenuIcon,
  Notifications,
  SearchIcon,
} from "@/components";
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
    showPostFilter,
    toggleShowPostFilter,
    postFilterRef,
    handleSearch,
    notifications,
    unseenNotificationsCount,
    showNotifications,
    notificationsRef,
    bellIconRef,
    toggleShowNotifications,
    markAll,
    markOne,
  } = useHeader();

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full flex justify-between items-center text-white py-4 px-4 md:px-8 z-30 bg-background-dark",
        !isActive("/") && "bg-dark-blue"
      )}
    >
      <Link
        href={user ? "/dashboard/news-feed" : "/"}
        className="hidden md:block text-nowrap"
      >
        <h2 className="text-sm font-bold text-text-light">MOVIE QUOTES</h2>
      </Link>
      {!user && (
        <Link href={user ? "/dashboard/news-feed" : "/"}>
          <h2 className="text-sm font-bold text-text-light block md:hidden">
            MOVIE QUOTES
          </h2>
        </Link>
      )}
      {user && (
        <MenuIcon className="block md:hidden" onClick={toggleShowSidebar} />
      )}
      {showSidebar && (
        <div
          className="absolute left-0 top-0 bg-background-dark pl-12 pr-32 py-10 pb-52 rounded-r-lg z-10"
          ref={sidebarRef}
        >
          <DashboardSidebar
            logout={() => {
              logout();
              toggleShowSidebar();
            }}
            toggleShowSidebar={toggleShowSidebar}
          />
        </div>
      )}
      <div className="flex gap-8 items-center">
        {user && (
          <div className="relative">
            {unseenNotificationsCount > 0 && (
              <div className="absolute w-5 h-5 text-white rounded-full flex items-center justify-center -top-2 -right-2 bg-red font-bold text-xs">
                {unseenNotificationsCount}
              </div>
            )}
            <div ref={bellIconRef}>
              <BellIcon
                className="w-6 h-6 cursor-pointer"
                onClick={toggleShowNotifications}
              />
            </div>
            {showNotifications && (
              <div ref={notificationsRef}>
                <Notifications
                  items={notifications}
                  markAll={markAll}
                  markOne={markOne}
                />
              </div>
            )}
          </div>
        )}
        <LangDropdown />
        {!user && (
          <div className="flex items-center gap-2 md:gap-4">
            <Link href={"/register"}>
              <Button className="text-sm md:text-[1rem]">{t("signup")}</Button>
            </Link>
            <Link href={"/login"}>
              <Button variant="dark" className="text-sm md:text-[1rem]">
                {t("login")}
              </Button>
            </Link>
          </div>
        )}
        {isActive("/dashboard/news-feed") && (
          <SearchIcon
            className="block md:hidden w-6 h-6"
            onClick={toggleShowPostFilter}
          />
        )}
        {showPostFilter && (
          <div
            className="block md:hidden absolute w-full left-0 top-0 h-[25rem] bg-[#12101A]"
            ref={postFilterRef}
          >
            <div className="flex h-[5rem] border-b border-text-gray">
              <div className="h-full w-[10%] flex items-center justify-center">
                <BackArrow className="w-6 h-6" onClick={toggleShowPostFilter} />
              </div>
              <input
                type="text"
                className="w-full h-full px-5 bg-inherit outline-none"
                placeholder="Search"
                onChange={handleSearch}
              />
            </div>
            <div className="w-full flex flex-col py-10 text-text-gray gap-5 ml-16">
              <p>
                Enter <span className="text-white font-bold">@</span> to search
                movies
              </p>
              <p>
                Enter <span className="text-white font-bold">#</span> to search
                quotes{" "}
              </p>
            </div>
          </div>
        )}
        {user && (
          <Button variant="dark" onClick={logout} className="hidden md:flex">
            {t("logout")}
          </Button>
        )}
      </div>
    </nav>
  );
};

export default Header;
