import { cn } from "@/helpers";
import React, { ChangeEvent } from "react";
import { useFormContext } from "react-hook-form";
import { Props } from "./types";
import { useTranslation } from "next-i18next";

const Textarea: React.FC<Props> = ({ className, language, ...props }) => {
  const {
    formState: { errors },
    register,
  } = useFormContext();
  const { t } = useTranslation("movies");

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    register(props.name).onChange(e);
    e.target.style.height = `auto`;
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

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
        onChange={handleChange}
        className={cn(
          "p-2 h-[4rem] flex items-center gap-1 w-full border border-text-gray bg-inherit rounded-md outline-none pr-12",
          errors[props.name] && "border-red",
          language === "ka" ? "indent-[8.5rem]" : "indent-[5.5rem]",
          className
        )}
      />
      {errors[props.name] && (
        <p className="text-sm text-danger ml-1 mt-1">
          {t(errors[props.name]?.message as string)}
        </p>
      )}
    </div>
  );
};

export default Textarea;
