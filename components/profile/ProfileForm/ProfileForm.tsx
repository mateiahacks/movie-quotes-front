import { FormProvider, SubmitHandler } from "react-hook-form";
import { ProfilePhotoUpload } from "../ProfilePhotoUpload";
import useProfileForm from "./useProfileForm";
import { UpdateProfileFormFields } from "@/types";
import {
  Button,
  FakeInput,
  FakeInputWrapper,
  Input,
  Loader,
} from "@/components";
import { objectToFormData, storageImgUrl } from "@/helpers";
import { PasswordValidationBox } from "../PasswordValidationBox";

const ProfileForm = () => {
  const {
    t,
    user,
    selectedAvatar,
    handleUpload,
    handleSubmit,
    formMethods,
    editingName,
    setEditingName,
    editingPassword,
    setEditingPassword,
    isSubmitable,
    update,
    isLoading,
  } = useProfileForm();

  const onSubmit: SubmitHandler<UpdateProfileFormFields> = async (
    data: UpdateProfileFormFields
  ) => {
    update(objectToFormData({ ...data, avatar: data.avatar[0] }));
  };

  console.log(formMethods.formState.errors);

  return (
    user && (
      <div className="h-full flex flex-col items-end gap-8 mb-20">
        <FormProvider {...formMethods}>
          <form
            id="profileForm"
            className="w-full bg-background-dark min-h-56 mt-24 rounded-xl relative pt-20 pb-28 flex flex-col items-center"
            onSubmit={handleSubmit(onSubmit)}
          >
            <ProfilePhotoUpload
              name="avatar"
              id="avatar"
              selectedImage={
                selectedAvatar ? selectedAvatar : storageImgUrl(user.avatar)
              }
              onChange={handleUpload}
              errorMessage={
                (formMethods.formState.errors["avatar"]?.message as string) ??
                undefined
              }
            />
            <div className="mt-20 w-[60%] flex flex-col gap-8">
              <FakeInputWrapper
                onClickEdit={() => setEditingName((prev) => !prev)}
              >
                <FakeInput
                  label="Username"
                  placeholder="Username"
                  value={user.name}
                />
              </FakeInputWrapper>
              {editingName && (
                <div className="w-[90%] text-black">
                  <Input
                    placeholder={t("name-placeholder")}
                    name="name"
                    label={t("new-name-label")}
                  />
                </div>
              )}
              <div className="w-full">
                <FakeInput label="Email" value={user.email} />
              </div>
              <FakeInputWrapper
                onClickEdit={() => setEditingPassword((prev) => !prev)}
              >
                <FakeInput
                  label="Password"
                  defaultValue={"testpasword"}
                  type={"password"}
                  className="pt-1"
                />
              </FakeInputWrapper>
              {editingPassword && (
                <div className="w-[90%] space-y-8 text-black">
                  <PasswordValidationBox
                    errors={formMethods.formState.errors}
                  />
                  <Input
                    name="password"
                    placeholder={t("new-password-label")}
                    label={t("new-password-label")}
                    type="password"
                    isPassword={true}
                  />
                  <Input
                    name="password_confirmation"
                    placeholder={t("new-confirm-password-label")}
                    label={t("new-confirm-password-label")}
                    type="password"
                    isPassword={true}
                  />
                </div>
              )}
            </div>
          </form>
        </FormProvider>
        {isSubmitable && (
          <div className="flex items-center gap-4">
            <Button className="border-none font-semibold" variant="dark">
              Cancel
            </Button>
            <Button type="submit" form="profileForm">
              {isLoading ? <Loader /> : "Submit"}
            </Button>
          </div>
        )}
      </div>
    )
  );
};

export default ProfileForm;
