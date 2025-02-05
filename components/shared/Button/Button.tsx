import { cva } from "class-variance-authority";
import { cn } from "@/helpers";
import { ButtonProps } from "./types";

const buttonVariants = cva(
  "w-full flex items-center justify-center rounded-sm text-white cursor-pointer pt-[0.1rem] text-nowrap",
  {
    variants: {
      variant: {
        red: "bg-red hover:bg-[#CC0E10]",
        dark: "bg-background border border-white",
      },
      size: { md: "h-8 px-5 text-sm font-bold" },
    },
    defaultVariants: {
      variant: "red",
      size: "md",
    },
  }
);

const Button: React.FC<ButtonProps> = ({
  variant,
  size,
  className,
  children,
  ...props
}) => {
  return (
    <button
      {...props}
      className={cn(buttonVariants({ variant, size, className }))}
    >
      {children}
    </button>
  );
};

export default Button;
