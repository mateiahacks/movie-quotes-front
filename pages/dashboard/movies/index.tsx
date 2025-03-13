import {
  DashboardLayout,
  FormWrapperModal,
  MovieForm,
  MovieList,
  MoviePageHeader,
} from "@/components";
import { useMovies } from "@/hooks";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const Movies = () => {
  const { t, movies, showMovieForm, toggleShowMovieForm } = useMovies();

  return (
    <DashboardLayout>
      <FormWrapperModal show={showMovieForm} toggleShow={toggleShowMovieForm}>
        <MovieForm toggleShowForm={toggleShowMovieForm} />
      </FormWrapperModal>
      <div className="px-5 md:px-0 md:pl-16 flex flex-col items-center gap-6 absolute-center-x overflow-auto no-scrollbar w-screen bg-[#191725] pb-10">
        <MoviePageHeader
          t={t}
          movieCount={movies.length}
          toggleShowMovieForm={toggleShowMovieForm}
        />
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
        "news-feed",
        "errors",
        "movies",
        "profile",
        "landing",
      ])),
    },
  };
}
