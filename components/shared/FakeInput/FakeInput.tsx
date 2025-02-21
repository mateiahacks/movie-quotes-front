import { cn } from "@/helpers";
import { FakeInputProps } from "./types";

const Input: React.FC<FakeInputProps> = ({ className, ...props }) => {
  return (
    <div className="flex flex-col gap-2 relative w-[90%]">
      <label className="text-white">{props.label}</label>
      <input
        {...props}
        className={cn(
          "w-full h-[2.4rem] md:px-3 md:border border-light-gray md:rounded-[0.25rem]",
          "text-md bg-grayish-blue md:bg-light-blue text-text-gray",
          className
        )}
        disabled
      />
    </div>
  );
};

export default Input;
