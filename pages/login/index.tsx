import { AuthModal, LandingPage } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function Login() {
  return (
    <>
      <AuthModal>
        <h2>Login</h2>
      </AuthModal>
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
