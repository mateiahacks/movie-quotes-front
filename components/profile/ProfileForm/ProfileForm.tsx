import { FormProvider, SubmitHandler } from "react-hook-form";
import { ProfilePhotoUpload } from "../ProfilePhotoUpload";
import useProfileForm from "./useProfileForm";
import { UpdateProfileFormFields } from "@/types";
import { Button, Input } from "@/components";

const ProfileForm = () => {
  const { user, selectedAvatar, handleUpload, handleSubmit, formMethods } =
    useProfileForm();

  const onSubmit: SubmitHandler<UpdateProfileFormFields> = (
    data: UpdateProfileFormFields
  ) => {
    console.log(data);
  };

  return (
    user && (
      <div>
        <FormProvider {...formMethods}>
          <form
            className="w-full bg-background-dark min-h-56 mt-24 rounded-xl relative pt-20 pb-10 flex flex-col items-center"
            onSubmit={handleSubmit(onSubmit)}
          >
            <ProfilePhotoUpload
              name="avatar"
              id="avatar"
              selectedImage={selectedAvatar}
              onChange={handleUpload}
            />
            {formMethods.formState.errors["avatar"]
              ? (formMethods.formState.errors["avatar"].message as string)
              : "test"}
            <div className="mt-20 w-[60%] flex flex-col gap-10">
              <Input type="password" placeholder="password" name="password" />
              <Input
                type="password"
                placeholder="password"
                name="password_confirmation"
              />
              <Button type="submit">Submit</Button>
            </div>
          </form>
        </FormProvider>
      </div>
    )
  );
};

export default ProfileForm;
