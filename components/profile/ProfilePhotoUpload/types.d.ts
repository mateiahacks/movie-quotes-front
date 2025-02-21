import { HTMLProps } from "react";

export type Props = {
  selectedImage?: string;
  errorMessage?: string;
  text: string;
} & HTMLProps<HTMLInputElement>;
