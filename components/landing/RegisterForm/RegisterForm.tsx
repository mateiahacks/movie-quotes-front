import { FormProvider } from "react-hook-form";
import useRegisterForm from "./useRegisterForm";

const RegisterForm = () => {
  const { t, formMethods, handleSubmit } = useRegisterForm();

  const onSubmit = () => {
    console.log("submit");
  };

  return (
    <FormProvider {...formMethods}>
      <form
        className="flex flex-col gap-5 items-center"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="text-white text-4xl font-semibold">
          {t("create-account")}
        </h2>
        <p className="text-text-gray text-md font-medium">
          {t("start-journey")}
        </p>
      </form>
    </FormProvider>
  );
};

export default RegisterForm;
