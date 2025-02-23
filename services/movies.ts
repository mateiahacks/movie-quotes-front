import { AxiosResponse } from "axios";
import axios from "./axios";
import { Movie } from "@/types";

export const getMovies = async (
  word: string
): Promise<AxiosResponse<Movie[]>> => {
  return await axios
    .get("/api/movies", { params: { "filter[title]": word } })
    .then((res) => res.data);
};
