import { DashboardLayout } from "@/components";
import { useMovie } from "@/hooks";
import { GetStaticPaths } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Image from "next/image";

const Movie = () => {
  const { movie, locale } = useMovie();

  return (
    movie && (
      <DashboardLayout>
        <div className="mt-6 ml-10 space-y-10 mb-20 md:pr-64">
          <h2 className="text-xl font-semibold">Movie description</h2>
          <div className="flex gap-5">
            <Image
              alt="movie-image"
              src={
                movie.image
                  ? movie.image
                  : `https://picsum.photos/id/${movie.id * 8}/200/300`
              }
              width={800}
              height={350}
              className="object-contain w-[50rem] h-[25rem] rounded-lg"
            />
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-semibold text-text-light">{`${movie.title[locale]} (${movie.release_date})`}</h2>
              <div className="flex items-center gap-2">
                {movie.genres.map((genre) => (
                  <div
                    key={genre.id}
                    className="flex gap-2 items-center text-sm font-bold bg-text-gray px-2 py-[0.15rem] pt-1 rounded-sm"
                  >
                    {genre.name[locale]}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <p className="text-light-blue font-bold">Director:</p>
                <span className="text-white font-bold">
                  {movie.director[locale]}
                </span>
              </div>
              <p>{movie.description[locale]}</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    )
  );
};

export default Movie;

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: true,
  };
};

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, [
        "movies",
        "profile",
        "landing",
      ])),
    },
  };
}
