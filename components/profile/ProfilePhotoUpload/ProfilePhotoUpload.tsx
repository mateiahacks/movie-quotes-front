import React from "react";
import { Props } from "./types";
import Image from "next/image";
import { useFormContext } from "react-hook-form";

const ProfilePhotoUpload: React.FC<Props> = ({
  errorMessage,
  selectedImage,
  text,
  ...props
}) => {
  const { register } = useFormContext();

  return (
    <>
      <label
        htmlFor={props.id}
        className="absolute-center top-28 md:top-10 flex flex-col items-center gap-5 cursor-pointer"
      >
        <Image
          alt="photo"
          src={selectedImage ? selectedImage : "/images/default-avatar.png"}
          width={150}
          height={150}
          className="rounded-full w-36 h-36 object-cover object-center"
        />
        <p>{text}</p>
        {errorMessage && (
          <p className="text-sm text-danger ml-1 -mt-3">{errorMessage}</p>
        )}
      </label>
      <input
        type="file"
        accept="image/*"
        className="hidden"
        {...register(props.name ?? "avatar")}
        {...props}
      />
    </>
  );
};

export default ProfilePhotoUpload;
