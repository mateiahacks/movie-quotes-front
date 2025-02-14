import { Button, Checkbox, GoogleIcon, Input, Loader } from "@/components";
import useLoginForm from "./useLoginForm";
import { FormProvider, SubmitHandler } from "react-hook-form";
import { LoginFormFields } from "@/types";

const LoginForm = () => {
  const { t, formMethods, loginUser, handleSubmit, isLoading, push } =
    useLoginForm();

  const onSubmit: SubmitHandler<LoginFormFields> = (data: LoginFormFields) => {
    loginUser(data);
  };

  return (
    <FormProvider {...formMethods}>
      <form
        className="flex flex-col gap-8 items-center"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="text-center space-y-5">
          <h2 className="text-white text-3xl font-semibold">
            {t("log-in-to-your-account")}
          </h2>
          <p className="text-text-gray text-md font-medium">
            {t("welcome-back")}
          </p>
        </div>
        <div className="w-[23rem] flex flex-col gap-4">
          <Input
            type="text"
            placeholder={t("login-placeholder")}
            label={t("email-label")}
            name="login"
          />
          <Input
            type="password"
            placeholder={t("password-label")}
            label={t("password-label")}
            name="password"
            isPassword={true}
          />
          <div className="flex w-full justify-between">
            <Checkbox label={t("remember")} name="remember" />
            <p className="text-sky-blue hover:underline cursor-pointer text-sm">
              {t("forgot-password")}
            </p>
          </div>
          <Button className="w-full h-10 mt-3" type="submit">
            {isLoading ? <Loader /> : t("sign-in")}
          </Button>
          <a href={`${process.env.BACKEND_URL}/api/google/redirect`}>
            <Button className="w-full h-10" variant="dark" type="button">
              <GoogleIcon />
              <p className="ml-3">Sign in with Google</p>
            </Button>
          </a>
        </div>
        <p className="text-text-gray text-md font-medium">
          {t("dont-have-an-account")}
          <span
            className="text-sky-blue hover:underline cursor-pointer ml-2"
            onClick={() => push("/register")}
          >
            {t("signup")}
          </span>
        </p>
      </form>
    </FormProvider>
  );
};

export default LoginForm;
