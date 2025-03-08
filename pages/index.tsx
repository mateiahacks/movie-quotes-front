import { LandingPage } from "@/components";
import { AuthContext } from "@/contexts";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useRouter } from "next/router";
import { useContext } from "react";

export default function Home() {
  const { user } = useContext(AuthContext);
  const { push } = useRouter();

  if (user) {
    push("/dashboard/news-feed");
  }

  return (
    <>
      <LandingPage />
    </>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["landing"])),
    },
  };
}
