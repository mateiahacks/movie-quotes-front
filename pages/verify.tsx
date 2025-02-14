import {
  AuthModal,
  Button,
  LandingPage,
  Loader,
  ExpiredIcon,
  SuccessIcon,
  EmailSentIcon,
} from "@/components";
import { useVerify } from "@/hooks";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function Verify() {
  const { isLoading, isError, isSuccess, t, isSending, handleClick, isSent } =
    useVerify();

  return (
    <>
      {isSent && (
        <AuthModal>
          <div className="flex flex-col items-center gap-7 w-[24rem]">
            <EmailSentIcon />
            <h2 className="text-4xl text-white font-semibold">
              {t("thank-you")}
            </h2>
            <p className="text-white text-center text-md">{t("check-email")}</p>
            <a href="https://gmail.com" target="_blank" className="w-full">
              <Button className="w-full h-10 text-md font-medium">
                {t("go-to-email")}
              </Button>
            </a>
          </div>
        </AuthModal>
      )}
      {!isSent && (
        <AuthModal>
          {isLoading ? (
            <Loader />
          ) : (
            <div className="flex flex-col items-center gap-7 w-[24rem]">
              {isSuccess && <SuccessIcon />}
              {isError && <ExpiredIcon />}
              <h2 className="text-4xl text-white font-semibold">
                {isSuccess ? t("thank-you") : t("link-expired")}
              </h2>
              <p className="text-white text-center text-md">
                {isSuccess
                  ? t("your-account-has-been-activated")
                  : t("login-link-has-expired")}
              </p>
              <Button
                className="w-full h-10 text-md font-medium"
                onClick={handleClick}
              >
                {!isSending &&
                  (isSuccess
                    ? t("go-to-my-news-feed")
                    : t("request-another-link"))}
                {isSending && <Loader />}
              </Button>
            </div>
          )}
        </AuthModal>
      )}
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
