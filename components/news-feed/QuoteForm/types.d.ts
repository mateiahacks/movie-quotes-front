import { Movie, Quote } from "@/types";

export type Props = {
  toggleShowForm: () => void;
  isDeleting?: boolean;
  handleDelete?: function;
  movie?: Movie;
  quote?: Quote;
};
