import { AuthModal, LandingPage } from "@/components";
import { RegisterForm } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function Register() {
  return (
    <>
      <AuthModal>
        <RegisterForm />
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
