import {
  Button,
  FakeInput,
  FakeInputWrapper,
  Input,
} from "@/components/shared";
import { ProfilePhotoUpload } from "../ProfilePhotoUpload";
import { Props } from "./types";
import { BackArrow } from "@/components/icons";
import Link from "next/link";

const MobileProfileForm: React.FC<Props> = ({
  selectedAvatar,
  onUpload,
  t,
  user,
  setEditingName,
  editingName,
  editingPassword,
  setEditingPassword,
  onSubmit,
}) => {
  return (
    <form
      className="block md:hidden bg-grayish-blue w-full h-full mt-10 fixed left-0 top-24 px-10"
      onSubmit={onSubmit}
    >
      <Link href={"/"} className="absolute -top-12">
        <BackArrow className=" w-5 h-5" />
      </Link>
      {editingName && (
        <div className="w-full text-black mt-10">
          <Input
            placeholder={t("new-name-label")}
            name="name"
            label={t("new-name-label")}
          />
          <div className="flex w-full justify-between pr-4 mt-10">
            <Button
              variant="dark"
              className="border-none"
              type="button"
              onClick={() => setEditingName(false)}
            >
              {t("cancel")}
            </Button>
            <Button className="border-none" type="submit">
              {t("submit")}
            </Button>
          </div>
        </div>
      )}
      {editingPassword && (
        <div className="w-full text-black mt-10 space-y-10">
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
          <div className="flex w-full justify-between pr-4 mt-10">
            <Button
              variant="dark"
              className="border-none"
              type="button"
              onClick={() => setEditingPassword(false)}
            >
              {t("cancel")}
            </Button>
            <Button className="border-none" type="submit">
              {t("submit")}
            </Button>
          </div>
        </div>
      )}
      {!(editingName || editingPassword) && (
        <>
          <ProfilePhotoUpload
            name="avatar"
            id="avatar"
            selectedImage={selectedAvatar}
            errorMessage=""
            onChange={(e) => {
              onUpload(e);
              onSubmit();
            }}
            text={t("upload-new-photo")}
          />
          <div className="mt-64 flex flex-col gap-8 w-full">
            <FakeInputWrapper
              onClickEdit={() => setEditingName((prev: boolean) => !prev)}
            >
              <FakeInput
                label={t("username-label")}
                placeholder={t("new-name-label")}
                value={user.name}
              />
            </FakeInputWrapper>
            <div className="w-full border-b border-light-gray md:border-none">
              <FakeInput
                label={t("email")}
                value={user.email}
                placeholder={t("email-placeholder")}
              />
            </div>
            {!user.google_id && (
              <FakeInputWrapper
                onClickEdit={() => setEditingPassword((prev: boolean) => !prev)}
              >
                <FakeInput
                  label={t("password")}
                  defaultValue={"testpasword"}
                  type={"password"}
                  className="pt-1"
                />
              </FakeInputWrapper>
            )}
          </div>
        </>
      )}
    </form>
  );
};

export default MobileProfileForm;
