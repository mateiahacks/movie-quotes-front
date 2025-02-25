import Image from "next/image";
import { Props } from "./types";
import { cn } from "@/helpers";
import { useDropzone } from "react-dropzone";
import { useCallback } from "react";
import { useFormContext } from "react-hook-form";

const DragAndDrop: React.FC<Props> = ({ selectedImage, setSelectedImage }) => {
  const {
    formState: { errors },
    setValue,
  } = useFormContext();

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

  return (
    <div
      className={cn(
        "px-3 py-5 flex items-center gap-5 w-full border border-text-gray bg-inherit rounded-md relative",
        errors["image"] && "border-red"
      )}
      {...getRootProps()}
    >
      {isDragActive && (
        <div className="w-96 h-36 object-contain bg-text-gray">active</div>
      )}
      {selectedImage && (
        <Image
          alt="movie-image"
          src={selectedImage}
          width={500}
          height={200}
          className="w-96 h-36 object-contain"
        />
      )}
      <div
        className={cn("flex gap-5 items-center", selectedImage && "flex-col")}
      >
        <div>
          <p>Drag & drop your image here</p>
        </div>
        <div className="bg-purple p-2 rounded-sm hover:bg-purple-700 cursor-pointer">
          Choose file
        </div>
        <input
          type="file"
          className="hidden"
          accept="image/*"
          name="image"
          {...getInputProps()}
        />
      </div>
      {errors["image"] && <p>{errors["image"].message as string}</p>}
    </div>
  );
};

export default DragAndDrop;
