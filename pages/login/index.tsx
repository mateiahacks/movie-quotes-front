import { AuthModal, LandingPage, LoginForm } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function Login() {
  return (
    <>
      <AuthModal>
        <LoginForm />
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
