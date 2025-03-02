import { Movie } from "@/types";
import React from "react";
import { MovieCard } from "../MovieCard";
import Link from "next/link";

const MovieList: React.FC<{ items: Movie[] }> = ({ items }) => {
  return (
    <div className="flex flex-wrap gap-y-10 justify-between md:w-2/3">
      {items.map((movie) => (
        <Link
          href={`/dashboard/movies/${movie.id}`}
          key={movie.id}
          className="cursor-pointer"
        >
          <MovieCard movie={movie} />
        </Link>
      ))}
    </div>
  );
};

export default MovieList;
