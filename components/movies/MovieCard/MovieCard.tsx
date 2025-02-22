import { Movie } from "@/types";
import React from "react";

const MovieCard: React.FC<{ movie: Movie }> = ({ movie }) => {
  return (
    <div>
      <h2>{movie.title}</h2>
    </div>
  );
};

export default MovieCard;
