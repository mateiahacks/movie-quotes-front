import { Button, Input, Loader, BackArrow, SuccessIcon } from "@/components";
import useResetPasswordForm from "./useResetPasswordForm";
import { FormProvider, SubmitHandler } from "react-hook-form";
import { ResetPasswordFormFields } from "@/types";
import Link from "next/link";

const ResetPasswordForm = () => {
  const {
    t,
    formMethods,
    handleSubmit,
    isLoading,
    reset,
    email,
    token,
    isSuccess,
  } = useResetPasswordForm();

  const onSubmit: SubmitHandler<ResetPasswordFormFields> = (
    data: ResetPasswordFormFields
  ) => {
    reset({ ...data, email, token });
  };

  return (
    <>
      {isSuccess ? (
        <div className="flex flex-col items-center gap-7 w-[24rem]">
          <SuccessIcon />
          <h2 className="text-4xl text-white font-semibold">{t("success")}</h2>
          <p className="text-white text-center text-md">
            {t("password-changed")}
          </p>
          <Link href="/login" className="w-full">
            <Button className="w-full h-10 text-md font-medium">
              {t("login")}
            </Button>
          </Link>
        </div>
      ) : (
        <FormProvider {...formMethods}>
          <form
            className="flex flex-col gap-8 items-center"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="text-center space-y-5 w-[20rem] md:w-[23rem]">
              <h2 className="text-white text-3xl font-semibold">
                {t("create-new-password")}
              </h2>
              <p className="text-text-gray text-md font-medium">
                {t("create-new-password-placeholder")}
              </p>
            </div>
            <div className="w-[20rem] md:w-[23rem] flex flex-col gap-4">
              <Input
                type="password"
                name="password"
                placeholder={t("name-placeholder")}
                label={t("password-label")}
                isPassword={true}
              />
              <Input
                type="password"
                name="password_confirmation"
                placeholder={t("confirm-password-placeholder")}
                label={t("confirm-password-placeholder")}
                isPassword={true}
              />
              <Button className="w-full h-10 mt-3" type="submit">
                {isLoading ? <Loader /> : t("reset-password")}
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

export default ResetPasswordForm;
