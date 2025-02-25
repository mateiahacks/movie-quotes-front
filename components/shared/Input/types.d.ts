export type InputProps = {
  label: string;
  name: string;
  isPassword?: boolean;
  isPosting?: boolean;
  language?: string;
} & HTMLProps<HTMLInputElement>;

export type EyeIconProps = {
  type?: string;
  handleClick: () => void;
};
