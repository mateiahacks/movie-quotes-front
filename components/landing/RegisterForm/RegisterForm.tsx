import { FormProvider, SubmitHandler } from "react-hook-form";
import useRegisterForm from "./useRegisterForm";
import { Button, Input } from "@/components/shared";
import { GoogleIcon } from "@/components";
import { RegisterFormFields } from "@/types";

const RegisterForm = () => {
  const { t, formMethods, handleSubmit, push } = useRegisterForm();

  const onSubmit: SubmitHandler<RegisterFormFields> = (
    data: RegisterFormFields
  ) => {
    console.log(data);
  };

  return (
    <FormProvider {...formMethods}>
      <form
        className="flex flex-col gap-8 items-center"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="text-center space-y-5">
          <h2 className="text-white text-3xl font-semibold">
            {t("create-account")}
          </h2>
          <p className="text-text-gray text-md font-medium">
            {t("start-journey")}
          </p>
        </div>
        <div className="w-[23rem] flex flex-col gap-4">
          <Input
            type="text"
            placeholder={t("name-placeholder")}
            label={t("name-label")}
            name="name"
          />
          <Input
            type="email"
            placeholder={t("name-placeholder")}
            label={t("email-label")}
            name="email"
          />
          <Input
            type="password"
            placeholder={t("name-placeholder")}
            label={t("password-label")}
            name="password"
          />
          <Input
            type="password"
            placeholder={t("name-placeholder")}
            label={t("password-confirmation-label")}
            name="password_confirmation"
          />
          <Button className="w-full h-10 mt-3" type="submit">
            {t("get-started")}
          </Button>
          <Button className="w-full h-10" variant="dark">
            <GoogleIcon />
            <p className="ml-3">Sign up with Google</p>
          </Button>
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
  );
};

export default RegisterForm;
