import {
  Button,
  DashboardLayout,
  FormWrapperModal,
  MovieForm,
  MovieInfo,
  QuoteForm,
  QuoteListing,
  SquarePlusIcon,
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
    showCreateQuoteForm,
    toggleShowCreateQuoteForm,
  } = useMovie();

  return (
    movie && (
      <DashboardLayout>
        <FormWrapperModal show={showEditForm} toggleShow={toggleShowEditForm}>
          <MovieForm toggleShowForm={toggleShowEditForm} movie={movie} />
        </FormWrapperModal>
        <FormWrapperModal
          show={showCreateQuoteForm}
          toggleShow={toggleShowCreateQuoteForm}
        >
          <QuoteForm toggleShowForm={toggleShowCreateQuoteForm} movie={movie} />
        </FormWrapperModal>
        <div className="bg-[#191725] absolute-center-x flex flex-col items-center w-screen mt-6 md:pl-10 space-y-10 mb-20 md:pr-64 p-3 md:p-0">
          <div className="md:ml-64 flex flex-col gap-10">
            <h2 className="text-xl font-semibold w-full">
              {t("movie-description")}
            </h2>
            <div className="md:flex gap-5 w-full space-y-10 md:space-y-0">
              <Image
                alt="movie-image"
                src={
                  movie.image
                    ? movie.image
                    : `https://picsum.photos/id/${movie.id * 8}/200/300`
                }
                width={800}
                height={350}
                className="object-cover w-[50rem] h-[12rem] md:h-[25rem] rounded-lg"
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
            <div className="h-[2.5rem] mt-16 w-full md:w-fit md:mt-0 flex flex-col-reverse md:flex-row gap-5 md:gap-5 md:items-center justify-around self-start relative">
              <div className="h-full w-36 flex items-center md:mr-5">
                <p className="font-bold text-lg ml-3">{`${t("quotes-total")} (${
                  movie.quotes.length
                })`}</p>
              </div>
              <div className="hidden md:block w-[0.0625rem] bg-text-gray absolute-center h-1/2"></div>
              <div
                className="h-full md:w-36 flex items-center md:border-none border-b border-text-gray w-full pb-10"
                onClick={toggleShowCreateQuoteForm}
              >
                <Button className="w-fit md:w-full ml-1 flex items-center gap-2 h-9 md:mt-10">
                  <SquarePlusIcon />
                  <p>{t("add-quote")}</p>
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-10 mb-10">
              {movie.quotes.map((quote) => (
                <QuoteListing key={quote.id} quote={quote} movie={movie} />
              ))}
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
        "news-feed",
        "errors",
        "movies",
        "profile",
        "landing",
      ])),
    },
  };
}
