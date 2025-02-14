import React from "react";
import { PosterProps } from "./types";
import { cn } from "@/helpers";

const Poster: React.FC<PosterProps> = ({
  bgImageClassName,
  quote,
  signature,
  topPositionClassName,
}) => {
  return (
    <>
      <div
        className={cn(`hidden md:block parallax z-20`, bgImageClassName)}
      ></div>
      <div
        className={cn(
          `relative md:absolute w-full h-[30rem] md:h-screen flex flex-col z-10 ${bgImageClassName} bg-no-repeat bg-cover bg-center md:bg-none`,
          topPositionClassName
        )}
      >
        <div className="my-auto ml-10 md:ml-52 font-bold text-text-light flex flex-col gap-5 z-10 relative">
          <div className="hidden md:block bg-text-light h-[0.15rem] w-16 absolute -left-24 top-10"></div>
          <h1 className="text-lg md:text-5xl md:w-[50rem] md:leading-[4rem]">
            “{quote} “
          </h1>
          <h1 className="mt-7 text-xl">{signature}</h1>
        </div>
      </div>
    </>
  );
};

export default Poster;
