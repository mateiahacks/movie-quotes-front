import { HTMLProps } from "react";

export type Props = {
  selectedImage?: string;
} & HTMLProps<HTMLInputElement>;
