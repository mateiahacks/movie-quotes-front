import { DashboardLayout } from "@/components";
import { useMovies } from "@/hooks";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const Movies = () => {
  const { t, movies } = useMovies();

  return (
    <DashboardLayout>
      <div className="mt-6 ml-10">
        <div>
          <h2 className="text-lg font-semibold">{`${t(
            "my-list-of-movies"
          )} (${t("total")} ${movies.length})`}</h2>
        </div>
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
