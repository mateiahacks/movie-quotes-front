import { Genre } from "@/types";

export type Props = {
  genres: Genre[];
  selectedGenres: Genre[];
  handleSelect: (newGenre: Genre) => void;
  handleRemove: (genre: Genre) => void;
};
