import React from "react";
import { Props } from "./types";
import { Button, SearchIcon, SquarePlusIcon } from "@/components";
import useMoviePageHeader from "./useMoviePageHeader";
import { useMovieSearch } from "@/hooks";

const MoviePageHeader: React.FC<Props> = ({
  movieCount,
  t,
  toggleShowMovieForm,
}) => {
  const { showSearch, toggleShowSearch, ref } = useMoviePageHeader();
  const { handleSearch } = useMovieSearch();

  return (
    <div className="flex items-center justify-between md:w-2/3 gap-5">
      <h2 className="text-lg font-semibold">{`${t("my-list-of-movies")} (${t(
        "total"
      )} ${movieCount})`}</h2>

      <div className="flex items-center gap-5">
        {!showSearch && (
          <div
            className="hidden md:flex items-center gap-3"
            onClick={toggleShowSearch}
          >
            <SearchIcon className="w-4 h-4" />

            <span>{t("search")}</span>
          </div>
        )}
        {showSearch && (
          <div className="flex items-center" ref={ref}>
            <div className="border-b border-light-gray h-[2.4rem] pt-[0.6rem] pr-3">
              <SearchIcon className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search"
              className="h-[2.4rem] border-b border-light-gray bg-inherit outline-none"
              autoFocus
              onChange={handleSearch}
            />
          </div>
        )}
        <Button
          className="flex gap-2 items-center h-9"
          onClick={toggleShowMovieForm}
        >
          <SquarePlusIcon />
          <p>{t("add-movie")}</p>
        </Button>
      </div>
    </div>
  );
};

export default MoviePageHeader;
