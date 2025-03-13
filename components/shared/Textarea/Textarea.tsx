import { cn } from "@/helpers";
import React from "react";
import { useFormContext } from "react-hook-form";
import { Props } from "./types";

const Textarea: React.FC<Props> = ({ className, language, ...props }) => {
  const {
    formState: { errors },
    register,
  } = useFormContext();

  return (
    <div className="relative">
      <div className="text-sm absolute left-3 top-3 text-text-gray">
        {props.label}:
      </div>
      {language && (
        <div className="absolute right-3 top-[0.6rem] text-sm text-text-gray">
          {language === "en" ? "Eng" : "ქარ"}
        </div>
      )}
      <textarea
        {...register(props.name)}
        className={cn(
          "p-2 h-[5rem] flex items-center gap-1 w-full border border-text-gray bg-inherit rounded-md outline-none pr-12",
          errors[props.name] && "border-red",
          language === "en" ? "indent-[8.5rem]" : "indent-[5.5rem]",
          className
        )}
      />
    </div>
  );
};

export default Textarea;
