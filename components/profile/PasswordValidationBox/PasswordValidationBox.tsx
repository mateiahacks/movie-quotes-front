import React from "react";
import { PasswordValidationBoxProps } from "./types";
import { cn } from "@/helpers";

const PasswordValidationBox: React.FC<PasswordValidationBoxProps> = ({
  errors,
}) => {
  const passwordError1 =
    errors["password"]?.message ===
    "Password must be at least 8 characters long";

  const passwordError2 =
    errors["password"]?.message ===
    "Password must be maximum 15 characters long";

  return (
    <div className="w-full px-5 py-6 border border-[#CED4DA33] rounded-md bg-background-dark text-white space-y-3">
      <h2 className="text-md">Password should contain</h2>
      <div className="space-y-2">
        <div
          className={cn(
            "text-white text-sm flex gap-3 items-center",
            passwordError1 && "text-text-gray"
          )}
        >
          <div
            className={cn(
              "w-1 h-1 rounded-full bg-green-600 mb-[0.155rem]",
              passwordError1 && "bg-text-gray"
            )}
          ></div>
          <p>8 or more characters</p>
        </div>
        <div
          className={cn(
            "text-white text-sm flex gap-3 items-center",
            passwordError2 && "text-text-gray"
          )}
        >
          <div
            className={cn(
              "w-1 h-1 rounded-full bg-green-600 mb-[0.155rem]",
              passwordError2 && "bg-text-gray"
            )}
          ></div>
          <p>15 lowercase characters</p>
        </div>
      </div>
    </div>
  );
};

export default PasswordValidationBox;
