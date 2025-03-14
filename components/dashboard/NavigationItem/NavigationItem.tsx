import Link from "next/link";
import { NavigationItemProps } from "./types";

const NavigationItem: React.FC<NavigationItemProps> = ({
  icon,
  content,
  navigateTo,
  onClick,
}) => {
  return (
    <Link href={navigateTo} onClick={onClick}>
      <div className="flex items-center justify-between w-44 cursor-pointer text-nowrap">
        <div className="mb-2">{icon}</div>
        <p className="w-[60%]">{content}</p>
      </div>
    </Link>
  );
};

export default NavigationItem;
