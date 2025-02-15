import { FormProvider, SubmitHandler } from "react-hook-form";
import useRegisterForm from "./useRegisterForm";
import { Button, Input, Loader, GoogleIcon, EmailSentIcon } from "@/components";
import { RegisterFormFields } from "@/types";

const RegisterForm = () => {
  const {
    t,
    formMethods,
    handleSubmit,
    isLoading,
    registerUser,
    push,
    isSuccess,
  } = useRegisterForm();

  const onSubmit: SubmitHandler<RegisterFormFields> = (
    data: RegisterFormFields
  ) => {
    registerUser(data);
  };

  return (
    <>
      {isSuccess ? (
        <div className="flex flex-col items-center gap-7 w-[18rem] md:w-[24rem]">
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
      ) : (
        <FormProvider {...formMethods}>
          <form
            className="flex flex-col gap-8 items-center"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="text-center space-y-5 w-[20rem] md:w-[23rem]">
              <h2 className="text-white text-3xl font-semibold">
                {t("create-account")}
              </h2>
              <p className="text-text-gray text-md font-medium">
                {t("start-journey")}
              </p>
            </div>
            <div className="w-[20rem] md:w-[23rem] flex flex-col gap-4">
              <Input
                type="text"
                placeholder={t("name-placeholder")}
                label={t("name-label")}
                name="name"
              />
              <Input
                type="email"
                placeholder={t("email-placeholder")}
                label={t("email-label")}
                name="email"
              />
              <Input
                type="password"
                placeholder={t("name-placeholder")}
                label={t("password-label")}
                name="password"
                isPassword={true}
              />
              <Input
                type="password"
                placeholder={t("confirm-password-placeholder")}
                label={t("password-confirmation-label")}
                name="password_confirmation"
                isPassword={true}
              />
              <Button className="w-full h-10 mt-3" type="submit">
                {isLoading ? <Loader /> : t("get-started")}
              </Button>
              <a href={`${process.env.BACKEND_URL}/api/google/redirect`}>
                <Button className="w-full h-10" variant="dark" type="button">
                  <GoogleIcon />
                  <p className="ml-3">Sign up with Google</p>
                </Button>
              </a>
            </div>

            <p className="text-text-gray text-md font-medium">
              {t("already-have-an-account")}
              <span
                className="text-sky-blue hover:underline cursor-pointer ml-2"
                onClick={() => push("/login")}
              >
                {t("login")}
              </span>
            </p>
          </form>
        </FormProvider>
      )}
    </>
  );
};

export default RegisterForm;
