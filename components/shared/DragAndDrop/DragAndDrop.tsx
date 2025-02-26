import Image from "next/image";
import { Props } from "./types";
import { cn } from "@/helpers";
import useDragAndDrop from "./useDragAndDrop";

const DragAndDrop: React.FC<Props> = ({ selectedImage, setSelectedImage }) => {
  const { errors, getRootProps, getInputProps, isDragActive, t } =
    useDragAndDrop(setSelectedImage);

  return (
    <div
      className={cn(
        "px-3 py-5 flex items-center gap-5 w-full border border-text-gray bg-inherit rounded-md relative",
        errors["image"] && "border-red"
      )}
      {...getRootProps()}
    >
      {isDragActive && (
        <div className="w-96 h-36 object-contain bg-text-gray"></div>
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
          <p className="text-sm md:text-md">{t("drag-and-drop")}</p>
        </div>
        <div className="bg-purple p-2 rounded-sm hover:bg-purple-700 cursor-pointer text-sm md:text-md">
          {t("choose-file")}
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
