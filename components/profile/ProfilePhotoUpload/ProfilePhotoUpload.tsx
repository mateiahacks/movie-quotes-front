import React from "react";
import { Props } from "./types";
import Image from "next/image";

const ProfilePhotoUpload: React.FC<Props> = ({ selectedImage, ...props }) => {
  return (
    <>
      <label
        htmlFor={props.id}
        className="absolute-center top-10 flex flex-col items-center gap-5 cursor-pointer"
      >
        <Image
          alt="photo"
          src={selectedImage ? selectedImage : "/images/default-avatar.png"}
          width={150}
          height={150}
          className="rounded-full w-36 h-36 object-cover object-center"
        />
        <p>Upload new photo</p>
      </label>
      <input type="file" accept="image/*" className="hidden" {...props} />
    </>
  );
};

export default ProfilePhotoUpload;
