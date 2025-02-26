import {
  DashboardLayout,
  FormWrapperModal,
  MovieForm,
  MovieInfo,
} from "@/components";
import { useMovie } from "@/hooks";
import { GetStaticPaths } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Image from "next/image";

const Movie = () => {
  const {
    movie,
    locale,
    t,
    deleteMovie,
    isDeleting,
    toggleShowEditForm,
    showEditForm,
  } = useMovie();

  return (
    movie && (
      <DashboardLayout>
        <FormWrapperModal show={showEditForm} toggleShow={toggleShowEditForm}>
          <MovieForm toggleShowForm={toggleShowEditForm} movie={movie} />
        </FormWrapperModal>
        <div className="mt-6 ml-10 space-y-10 mb-20 md:pr-64">
          <h2 className="text-xl font-semibold">{t("movie-description")}</h2>
          <div className="md:flex gap-5">
            <Image
              alt="movie-image"
              src={
                movie.image
                  ? movie.image
                  : `https://picsum.photos/id/${movie.id * 8}/200/300`
              }
              width={800}
              height={350}
              className="object-contain w-[50rem] h-[12rem] md:h-[25rem] rounded-lg"
            />
            <MovieInfo
              movie={movie}
              locale={locale}
              t={t}
              deleteMovie={deleteMovie}
              isDeleting={isDeleting}
              toggleShowEditForm={toggleShowEditForm}
            />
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
