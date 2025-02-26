import { Movie } from "@/types";

export type Props = {
  movie: Movie;
  locale: string;
  t: function;
  isDeleting: boolean;
  deleteMovie: function;
  toggleShowEditForm: () => void;
};
