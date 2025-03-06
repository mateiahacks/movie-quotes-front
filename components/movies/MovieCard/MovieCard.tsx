import { QuoteIcon } from "@/components/icons";
import { Movie } from "@/types";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";

const MovieCard: React.FC<{ movie: Movie }> = ({ movie }) => {
  const { locale } = useRouter();

  return (
    <div className="flex flex-col gap-5 w-[23rem]">
      <Image
        alt={"movie" + movie.id}
        src={
          movie.image
            ? movie.image
            : `https://picsum.photos/id/${movie.id * 8}/200/300`
        }
        width={400}
        height={400}
        className="w-[23.5rem] h-[23.5rem] object-cover object-center rounded-lg"
      />
      <h2 className="font-bold text-wrap">{`${movie.title[
        locale ?? "en"
      ].toUpperCase()} (${movie.release_date})`}</h2>
      <div className="font-bold flex items-center gap-3 cursor-pointer -mt-1">
        <p>{movie.quotes.length}</p>
        <QuoteIcon className="w-5 h-5 mb-1" />
      </div>
    </div>
  );
};

export default MovieCard;
