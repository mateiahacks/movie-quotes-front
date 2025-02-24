import { cn } from "@/helpers";
import React from "react";
import { useFormContext } from "react-hook-form";
import { Props } from "./types";

const Textarea: React.FC<Props> = ({ ...props }) => {
  const {
    formState: { errors },
    register,
  } = useFormContext();

  return (
    <div className="relative">
      <div className="text-sm absolute left-3 top-3 text-text-gray">
        {props.label}:
      </div>
      <textarea
        {...register(props.name)}
        className={cn(
          "indent-24 p-2 h-[6rem] flex items-center gap-1 w-full border border-text-gray bg-inherit rounded-md",
          errors[props.name] && "border-red"
        )}
      />
    </div>
  );
};

export default Textarea;
