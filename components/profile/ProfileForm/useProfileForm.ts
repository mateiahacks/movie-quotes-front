import { AuthContext } from "@/contexts";
import { UpdateProfileValidation } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "next-i18next";
import { ChangeEvent, useContext, useState } from "react";
import { useForm } from "react-hook-form";

export default function useProfileForm() {
  const { t } = useTranslation(["landing", "profile"]);
  const { user } = useContext(AuthContext);
  const [selectedAvatar, setSelectedAvatar] = useState(
    user?.avatar ?? "/images/default-avatar.png"
  );
  const [editingName, setEditingName] = useState<boolean>(false);
  const [editingPassword, setEditingPassword] = useState<boolean>(false);

  const isSubmitable =
    editingName ||
    editingPassword ||
    selectedAvatar !== "/images/default-avatar.png";

  const formMethods = useForm({
    resolver: zodResolver(UpdateProfileValidation),
    mode: "all",
    reValidateMode: "onChange",
  });

  const { handleSubmit, register } = formMethods;

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) {
      return;
    }
    register(event.target.name).onChange(event);
    const file = event?.target.files[0];
    setSelectedAvatar(URL.createObjectURL(file));
  };

  return {
    t,
    user,
    handleUpload,
    selectedAvatar,
    formMethods,
    handleSubmit,
    editingName,
    setEditingName,
    editingPassword,
    setEditingPassword,
    isSubmitable,
  };
}
