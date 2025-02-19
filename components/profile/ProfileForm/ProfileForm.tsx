import { FormProvider, SubmitHandler } from "react-hook-form";
import { ProfilePhotoUpload } from "../ProfilePhotoUpload";
import useProfileForm from "./useProfileForm";
import { UpdateProfileFormFields } from "@/types";
import { Button, FakeInput, FakeInputWrapper } from "@/components";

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
            <div className="mt-20 w-[60%] flex flex-col gap-8">
              <FakeInputWrapper>
                <FakeInput
                  label="Username"
                  placeholder="Username"
                  defaultValue={user.name}
                />
              </FakeInputWrapper>
              <div className="w-full">
                <FakeInput label="Email" defaultValue={user.email} />
              </div>
              <FakeInputWrapper>
                <FakeInput
                  label="Password"
                  defaultValue={"testpasword"}
                  type={"password"}
                  className="pt-1"
                />
              </FakeInputWrapper>
              <Button type="submit">Submit</Button>
            </div>
          </form>
        </FormProvider>
      </div>
    )
  );
};

export default ProfileForm;
