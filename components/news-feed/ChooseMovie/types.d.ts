import { Movie } from "@/types";

export type Props = {
  movies: Movie[];
  selectedMovie: Movie | null;
  setSelectedMovie: (movie: Movie) => void;
};
