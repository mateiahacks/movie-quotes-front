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
import Modal from "react-modal";
import { useToggle } from "@/hooks";

const MobileProfileForm: React.FC<Props> = ({
  selectedAvatar,
  onUpload,
  t,
  user,
  setEditingName,
  editingName,
  editingPassword,
  setEditingPassword,
  showConfirmationModal,
  toggleShowConfirmationModal,
  onSubmit,
}) => {
  return (
    <form
      className="block md:hidden bg-grayish-blue w-full h-full mt-10 fixed left-0 top-24 px-10"
      id="mobileProfileForm"
      onSubmit={onSubmit}
    >
      <Modal
        isOpen={showConfirmationModal}
        overlayClassName={"modal-overlay"}
        shouldCloseOnOverlayClick={true}
        ariaHideApp={false}
        className={
          "rounded-lg flex flex-col gap-4 bg-grayish-blue absolute-center shadow-lg text-white"
        }
      >
        <div>
          <div className="w-[22rem] h-[10rem] flex items-center justify-center border-b border-gray-300">
            <h2 className="text-lg font-normal mt-3">
              Are you sure to make changes?
            </h2>
          </div>
          <div className="flex items-center justify-between h-[4rem] px-4">
            <Button
              variant="dark"
              className="border-none"
              type="button"
              onClick={toggleShowConfirmationModal}
            >
              Cancel
            </Button>
            <Button type="submit" form="mobileProfileForm">
              Confirm
            </Button>
          </div>
        </div>
      </Modal>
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
            <Button
              className="border-none"
              type="button"
              onClick={toggleShowConfirmationModal}
            >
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
            <Button
              className="border-none"
              type="button"
              onClick={toggleShowConfirmationModal}
            >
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
