import { AuthContext } from "@/contexts";
import { useTranslation } from "next-i18next";
import { ChangeEvent, useContext, useState } from "react";

export default function useProfileForm() {
  const { t } = useTranslation("profile");
  const { user } = useContext(AuthContext);
  const [selectedAvatar, setSelectedAvatar] = useState(
    user?.avatar ?? "/images/default-avatar.png"
  );

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) {
      return;
    }
    const file = event?.target.files[0];
    setSelectedAvatar(URL.createObjectURL(file));
  };

  return {
    t,
    user,
    handleUpload,
    selectedAvatar,
  };
}
