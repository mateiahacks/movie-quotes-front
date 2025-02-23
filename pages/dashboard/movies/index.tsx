import { DashboardLayout, MovieList, MoviePageHeader } from "@/components";
import { useMovies } from "@/hooks";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const Movies = () => {
  const { t, movies } = useMovies();

  return (
    <DashboardLayout>
      <div className="mt-6 ml-10 space-y-10 mb-20 w-[77rem]">
        <MoviePageHeader t={t} movieCount={movies.length} />
        <MovieList items={movies} />
      </div>
    </DashboardLayout>
  );
};

export default Movies;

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
