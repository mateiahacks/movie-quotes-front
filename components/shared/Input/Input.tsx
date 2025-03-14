import { cn } from "@/helpers";
import { InputProps } from "./types";
import { CrossedEyeIcon } from "@/components/icons";
import useInput from "./useInput";

const Input: React.FC<InputProps> = ({
  isPosting = false,
  isPassword = false,
  language,
  ...props
}) => {
  const { t, errors, togglePasswordVisibility, register, type } = useInput(
    props.type
  );

  if (isPosting) {
    return (
      <div
        className={cn(
          "h-[2.5rem] flex items-center gap-1 w-full border border-text-gray bg-inherit rounded-md relative",
          errors[props.name] && "border-danger"
        )}
      >
        <div className="text-sm h-full w-fit text-nowrap flex items-center justify-center px-3 text-text-gray">
          {props.label}:
        </div>
        {language && (
          <div className="absolute right-3 top-[0.6rem] text-sm text-text-gray">
            {language === "en" ? "Eng" : "ქარ"}
          </div>
        )}
        <input
          {...props}
          {...register(props.name)}
          className="w-full h-full text-md bg-inherit outline-none pr-12"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 relative">
      <label className="text-white">{props.label}</label>
      <input
        {...props}
        className={cn(
          "w-full h-[2.4rem] px-3 border border-light-gray rounded-[0.25rem]",
          "text-md bg-light-blue",
          errors[props.name] && "border-danger"
        )}
        type={type}
        {...register(props.name)}
      />
      {errors[props.name] && (
        <p className="text-sm text-danger ml-1">
          {t(errors[props.name]?.message as string)}
        </p>
      )}
      {isPassword && (
        <CrossedEyeIcon
          className="absolute right-4 top-[2.813rem] cursor-pointer"
          onClick={togglePasswordVisibility}
        />
      )}
    </div>
  );
};

export default Input;
