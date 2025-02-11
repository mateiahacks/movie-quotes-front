import { cn } from "@/helpers";
import { InputProps } from "./types";

const Input: React.FC<InputProps> = ({ ...props }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-white">{props.label}</label>
      <input
        {...props}
        className={cn(
          "w-full h-[2.4rem] px-3 border border-light-gray rounded-[0.25rem]",
          "text-md bg-light-blue"
        )}
      />
    </div>
  );
};

export default Input;
