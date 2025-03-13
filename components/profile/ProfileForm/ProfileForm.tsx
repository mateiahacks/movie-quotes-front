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
import { objectToFormData } from "@/helpers";
import { PasswordValidationBox } from "../PasswordValidationBox";
import Link from "next/link";
import { MobileProfileForm } from "../MobileProfileForm";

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
    showConfirmationModal,
    toggleShowConfirmationModal,
    isSubmitable,
    update,
    isLoading,
    isMobile,
  } = useProfileForm();

  const onSubmit: SubmitHandler<UpdateProfileFormFields> = async (
    data: UpdateProfileFormFields
  ) => {
    update(objectToFormData({ ...data, avatar: data.avatar[0] }));
  };

  return (
    user && (
      <div className="h-full flex flex-col items-end gap-8 mb-20 w-1/2">
        <FormProvider {...formMethods}>
          {isMobile && (
            <MobileProfileForm
              user={user}
              selectedAvatar={selectedAvatar ? selectedAvatar : user.avatar}
              onUpload={handleUpload}
              editingName={editingName}
              setEditingName={setEditingName}
              editingPassword={editingPassword}
              setEditingPassword={setEditingPassword}
              onSubmit={handleSubmit(onSubmit)}
              showConfirmationModal={showConfirmationModal}
              toggleShowConfirmationModal={toggleShowConfirmationModal}
              t={t}
            />
          )}
          {!isMobile && (
            <form
              id="profileForm"
              className="w-full bg-background-dark min-h-56 mt-24 rounded-xl relative pt-20 pb-28 hidden md:flex flex-col items-center"
              onSubmit={handleSubmit(onSubmit)}
            >
              <ProfilePhotoUpload
                name="avatar"
                id="avatar"
                text={t("upload-new-photo")}
                selectedImage={selectedAvatar ? selectedAvatar : user.avatar}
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
                    label={t("username-label")}
                    placeholder={t("new-name-label")}
                    value={user.name}
                  />
                </FakeInputWrapper>
                {editingName && (
                  <div className="w-[90%] text-black">
                    <Input
                      placeholder={t("new-name-label")}
                      name="name"
                      label={t("new-name-label")}
                    />
                  </div>
                )}
                <div className="w-full">
                  <FakeInput label={t("email")} value={user.email} />
                </div>
                {!user.google_id && (
                  <FakeInputWrapper
                    onClickEdit={() => setEditingPassword((prev) => !prev)}
                  >
                    <FakeInput
                      label={t("password")}
                      defaultValue={"testpasword"}
                      type={"password"}
                      className="pt-1"
                    />
                  </FakeInputWrapper>
                )}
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
          )}
        </FormProvider>
        {isSubmitable && (
          <div className="hidden md:flex items-center gap-4">
            <Link href={"/"}>
              <Button className="border-none font-semibold" variant="dark">
                {t("cancel")}
              </Button>
            </Link>
            <Button type="submit" form="profileForm">
              {isLoading ? <Loader /> : t("submit")}
            </Button>
          </div>
        )}
      </div>
    )
  );
};

export default ProfileForm;
