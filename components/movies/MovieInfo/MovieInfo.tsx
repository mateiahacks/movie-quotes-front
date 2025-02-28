import { PencilIcon, TrashIcon, Loader } from "@/components";
import React from "react";
import { Props } from "./types";

const MovieInfo: React.FC<Props> = ({
  movie,
  locale,
  isDeleting,
  deleteMovie,
  toggleShowEditForm,
  t,
}) => {
  return (
    <div className="flex flex-col gap-4 w-full md:w-[30rem]">
      <div className="w-full flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-text-light">{`${movie.title[locale]} (${movie.release_date})`}</h2>
        <div className="hidden md:flex relative w-36 bg-dark-blue h-10 rounded-lg">
          <div
            className="w-full h-full flex items-center justify-center cursor-pointer"
            onClick={toggleShowEditForm}
          >
            <PencilIcon />
          </div>
          <div className="w-[0.0625rem] bg-text-gray absolute-center h-1/3"></div>
          <div
            className="w-full h-full flex items-center justify-center cursor-pointer"
            onClick={deleteMovie}
          >
            {isDeleting ? <Loader /> : <TrashIcon />}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {movie.genres.map((genre) => (
          <div
            key={genre.id}
            className="flex gap-2 items-center text-sm font-bold bg-text-gray px-2 py-[0.15rem] pt-1 rounded-sm"
          >
            {genre.name[locale]}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <p className="text-light-blue font-bold">{t("director")}:</p>
        <span className="text-white font-bold">{movie.director[locale]}</span>
      </div>
      <p>{movie.description[locale]}</p>
    </div>
  );
};

export default MovieInfo;
