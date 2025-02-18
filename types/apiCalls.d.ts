export type User = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  google_id: string | number;
  email_verified_at: string;
};

export type ResetPasswordDto = {
  emai: string;
  token: string;
} & ResetPasswordFormFields;
