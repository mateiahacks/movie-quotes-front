import { FormProvider, SubmitHandler } from "react-hook-form";
import useForgotPasswordForm from "./useForgotPasswordForm";
import { ForgotPasswordFormFields } from "@/types";
import {
  AuthMessage,
  BackArrow,
  Button,
  EmailSentIcon,
  Input,
  Loader,
} from "@/components";
import Link from "next/link";

const ForgotPasswordForm = () => {
  const { t, formMethods, sendResetLink, handleSubmit, isLoading, isSent } =
    useForgotPasswordForm();

  const onSubmit: SubmitHandler<ForgotPasswordFormFields> = (
    data: ForgotPasswordFormFields
  ) => {
    sendResetLink(data);
  };

  return (
    <>
      {isSent ? (
        <AuthMessage
          title={t("thank-you")}
          content={t("check-email")}
          icon={<EmailSentIcon />}
          buttonContent={t("go-to-email")}
          navigateTo="https://gmail.com"
        />
      ) : (
        <FormProvider {...formMethods}>
          <form
            className="flex flex-col gap-8 items-center"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="text-center space-y-5 w-[20rem] md:w-[23rem]">
              <h2 className="text-white text-3xl font-semibold">
                {t("forgot-password")}
              </h2>
              <p className="text-text-gray text-md font-medium">
                {t("forgot-password-placeholder")}
              </p>
            </div>
            <div className="w-[20rem] md:w-[23rem] flex flex-col gap-4">
              <Input
                type="email"
                name="email"
                placeholder={t("email-placeholder")}
              />
              <Button className="w-full h-10 mt-3" type="submit">
                {isLoading ? <Loader /> : t("send-instructions")}
              </Button>
            </div>
            <Link href="/login" className="flex items-center gap-4">
              <BackArrow />
              <p className="text-text-gray text-lg">{t("back-to-login")}</p>
            </Link>
          </form>
        </FormProvider>
      )}
    </>
  );
};

export default ForgotPasswordForm;
