import { XIcon } from "@/components/icons";
import { Props } from "./types";
import useGenreSelect from "./useGenreSelect";

const GenreSelect: React.FC<Props> = ({
  genres,
  selectedGenres,
  handleSelect,
  handleRemove,
}) => {
  const { ref, showDropdown, locale, toggleShowDropdown, t } = useGenreSelect();

  return (
    <div
      className="relative px-2 h-[2.5rem] flex items-center w-full border border-text-gray bg-inherit rounded-md cursor-pointer"
      onClick={toggleShowDropdown}
    >
      {selectedGenres.length === 0 && (
        <label className="text-text-gray text-sm">{t("select-genres")}</label>
      )}
      <div className="flex gap-1 items-center">
        {selectedGenres.map((genre) => (
          <div
            key={genre.id}
            className="flex gap-2 items-center text-xs bg-text-gray px-2 py-[0.15rem] pb-[0.20rem]"
          >
            <p>{genre.name[locale ?? "en"]}</p>
            <XIcon
              className="w-2 h-2 mt-[0.05rem]"
              onClick={(e: Event) => {
                e.stopPropagation();
                handleRemove(genre);
              }}
            />
          </div>
        ))}
      </div>
      {showDropdown && (
        <div
          className="absolute w-full top-[2.5rem] left-0 bg-dark-blue z-10"
          ref={ref}
        >
          {genres.map((genre) => (
            <div
              key={genre.id}
              className="px-4 py-2 hover:bg-background-dark cursor-pointer"
              onClick={() => handleSelect(genre)}
            >
              <p>{genre.name[locale ?? "en"]}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GenreSelect;
