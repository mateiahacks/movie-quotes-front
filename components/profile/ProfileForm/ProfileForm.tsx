import { ProfilePhotoUpload } from "../ProfilePhotoUpload";
import useProfileForm from "./useProfileForm";

const ProfileForm = () => {
  const { user, selectedAvatar, handleUpload } = useProfileForm();

  return (
    user && (
      <div>
        <div className="w-full bg-background-dark min-h-56 mt-24 rounded-xl relative">
          <ProfilePhotoUpload
            name="avatar"
            id="avatar"
            selectedImage={selectedAvatar}
            onChange={handleUpload}
          />
        </div>
      </div>
    )
  );
};

export default ProfileForm;
