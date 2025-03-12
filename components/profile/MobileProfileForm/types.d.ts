import { User } from "@/types";

export type Props = {
  user: User;
  selectedAvatar: string;
  onUpload: (event: ChangeEvent<HTMLInputElement>) => void;
  editingName: boolean;
  setEditingName: (value: SetStateAction<boolean>) => void;
  editingPassword: boolean;
  setEditingPassword: (value: SetStateAction<boolean>) => void;
  showConfirmationModal: boolean;
  toggleShowConfirmationModal: () => void;
  t: function;
  onSubmit: SubmitHandler<UpdateProfileFormFields>;
};
