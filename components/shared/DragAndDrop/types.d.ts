import { ChangeEvent } from "react";

export type Props = {
  handleUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  selectedImage: string;
  setSelectedImage: function;
};
