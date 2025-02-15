import { AuthModal, LandingPage, ResetPasswordForm } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function ResetPassword() {
  return (
    <>
      <AuthModal>
        <ResetPasswordForm />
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
