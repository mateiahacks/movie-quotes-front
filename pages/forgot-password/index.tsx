import { AuthModal, ForgotPasswordForm, LandingPage } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function ForgotPassword() {
  return (
    <>
      <AuthModal>
        <ForgotPasswordForm />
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
