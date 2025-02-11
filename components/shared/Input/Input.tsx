import { cn } from "@/helpers";
import { InputProps } from "./types";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "next-i18next";

const Input: React.FC<InputProps> = ({ ...props }) => {
  const {
    formState: { errors },
    register,
  } = useFormContext();
  const { t } = useTranslation("landing");

  return (
    <div className="flex flex-col gap-2">
      <label className="text-white">{props.label}</label>
      <input
        {...props}
        className={cn(
          "w-full h-[2.4rem] px-3 border border-light-gray rounded-[0.25rem]",
          "text-md bg-light-blue",
          errors[props.name] && "border-danger"
        )}
        {...register(props.name)}
      />
      {errors[props.name] && (
        <p className="text-sm text-danger ml-1">
          {t(errors[props.name]?.message as string)}
        </p>
      )}
    </div>
  );
};

export default Input;
