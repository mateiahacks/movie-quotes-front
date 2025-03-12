import Image from "next/image";
import useSidebar from "./useSidebar";
import Link from "next/link";
import { NavigationItem } from "../NavigationItem";
import { Button, CameraIcon, HomeIcon } from "@/components";

const DashboardSidebar: React.FC<{ logout?: () => void }> = ({ logout }) => {
  const { user, t, isActive } = useSidebar();

  return (
    user && (
      <div className="flex flex-col items-center gap-5 py-3">
        <Link href={"/dashboard/profile"} className="mb-5">
          <div className="flex gap-7 items-center cursor-pointer w-48">
            <Image
              alt="profile"
              className="rounded-full object-contain object-center w-16 h-16"
              src={user.avatar ? user.avatar : "/images/default-avatar.png"}
              width={50}
              height={50}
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
