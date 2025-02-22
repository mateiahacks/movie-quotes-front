import { Movie } from "@/types";
import React from "react";
import { MovieCard } from "../MovieCard";

const MovieList: React.FC<{ items: Movie[] }> = ({ items }) => {
  return (
    <div className="flex flex-wrap gap-10">
      {items.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
