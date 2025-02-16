import React from "react";
import { AuthMessageProps } from "./types";
import Link from "next/link";
import { Button } from "../Button";

const AuthMessage: React.FC<AuthMessageProps> = ({
  icon,
  title,
  content,
  buttonContent,
  navigateTo,
}) => {
  return (
    <div className="flex flex-col items-center gap-7 w-[24rem]">
      {icon}
      <h2 className="text-4xl text-white font-semibold">{title}</h2>
      <p className="text-white text-center text-md">{content}</p>
      <Link href={navigateTo} className="w-full">
        <Button className="w-full h-10 text-md font-medium">
          {buttonContent}
        </Button>
      </Link>
    </div>
  );
};

export default AuthMessage;
