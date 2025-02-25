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
      <div className="mt-6 ml-10 space-y-10 mb-20 md:pr-64">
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
        "movies",
        "profile",
        "landing",
      ])),
    },
  };
}
