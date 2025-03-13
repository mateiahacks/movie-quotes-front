import Image from "next/image";
import useSidebar from "./useSidebar";
import Link from "next/link";
import { NavigationItem } from "../NavigationItem";
import { Button, CameraIcon, HomeIcon } from "@/components";
import { cn } from "@/helpers";

const DashboardSidebar: React.FC<{
  logout?: () => void;
  toggleShowSidebar?: () => void;
}> = ({ logout, toggleShowSidebar }) => {
  const { user, t, isActive } = useSidebar();

  return (
    user && (
      <div className="flex flex-col items-center gap-5 py-3">
        <Link
          href={"/dashboard/profile"}
          className="mb-5"
          onClick={toggleShowSidebar}
        >
          <div className="flex gap-7 items-center cursor-pointer w-48">
            <Image
              alt="profile"
              className={cn(
                "rounded-full object-cover object-center w-16 h-16",
                isActive("/dashboard/profile") && "border border-red"
              )}
              src={user.avatar ? user.avatar : "/images/default-avatar.png"}
              width={100}
              height={100}
            />
            <div>
              <h2 className="text-xl">{user.name}</h2>
              <p className="text-xs text-nowrap">{t("edit-your-profile")}</p>
            </div>
          </div>
        </Link>
        <NavigationItem
          icon={
            <HomeIcon
              className="w-7"
              fill={isActive("/dashboard/news-feed") ? "red" : undefined}
            />
          }
          content={t("news-feed")}
          navigateTo="/dashboard/news-feed"
          onClick={toggleShowSidebar}
        />
        <NavigationItem
          icon={
            <CameraIcon
              className="w-7"
              fill={isActive("/dashboard/movies") ? "red" : undefined}
            />
          }
          content={t("list-of-movies")}
          navigateTo="/dashboard/movies"
          onClick={toggleShowSidebar}
        />
        <Button
          variant="dark"
          onClick={logout}
          className="flex md:hidden -ml-24 mt-10"
        >
          {t("logout")}
        </Button>
      </div>
    )
  );
};

export default DashboardSidebar;
