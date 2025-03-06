import React from "react";
import { Props } from "./types";
import { LangArrow, VideoIcon } from "@/components";
import useChooseMovie from "./useChooseMovie";
import { cn } from "@/helpers";

const ChooseMovie: React.FC<Props> = ({
  movies,
  selectedMovie,
  setSelectedMovie,
}) => {
  const { locale, ref, showDropdown, toggleShowDropdown, hasError } =
    useChooseMovie();

  return (
    <div
      className={cn(
        "flex items-center justify-between h-[4rem] px-4 relative bg-black rounded-md cursor-pointer",
        hasError && "border border-red"
      )}
      onClick={toggleShowDropdown}
    >
      <div className="flex items-center gap-3">
        <VideoIcon className="w-6 h-6" />
        <p className="font-normal text-lg mt-1">
          {selectedMovie ? selectedMovie.title[locale] : "Choose movie"}
        </p>
      </div>
      <LangArrow />

      {showDropdown && (
        <div
          className="absolute w-full top-[4rem] left-0 bg-dark-blue rounded-b-md z-20 max-h-[15rem] overflow-auto"
          ref={ref}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="h-[4rem] px-4 text-white flex items-center hover:bg-background-dark"
              onClick={() => setSelectedMovie(movie)}
            >
              <p>{movie.title[locale]}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChooseMovie;
