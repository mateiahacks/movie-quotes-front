import { Dispatch, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

export default function useDragAndDrop(
  setSelectedImage: Dispatch<string | ArrayBuffer | null>
) {
  const {
    formState: { errors },
    setValue,
  } = useFormContext();

  const { t } = useTranslation("movies");

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setValue("image", acceptedFiles);
      acceptedFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const binaryStr = reader.result;
          setSelectedImage(binaryStr);
        };
        reader.readAsDataURL(file);
      });
    },
    [setSelectedImage, setValue]
  );

  const { isDragActive, getRootProps, getInputProps } = useDropzone({
    onDrop,
  });

  return {
    errors,
    setValue,
    isDragActive,
    getRootProps,
    getInputProps,
    t,
  };
}
