import { cn } from "@/helpers";
import { InputProps } from "./types";
import { CrossedEyeIcon } from "@/components/icons";
import useInput from "./useInput";

const Input: React.FC<InputProps> = ({ isPassword = false, ...props }) => {
  const { t, errors, togglePasswordVisibility, register, type } = useInput(
    props.type
  );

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
