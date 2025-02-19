import {
  ForgotPasswordValidation,
  LoginValidation,
  RegisterValidation,
  ResetPasswordValidation,
  UpdateProfileValidation,
} from "@/schemas";
import * as zod from "zod";

export type RegisterFormFields = zod.infer<typeof RegisterValidation>;
export type LoginFormFields = zod.infer<typeof LoginValidation>;
export type ForgotPasswordFormFields = zod.infer<
  typeof ForgotPasswordValidation
>;
export type ResetPasswordFormFields = zod.infer<typeof ResetPasswordValidation>;
export type UpdateProfileFormFields = zod.infer<typeof UpdateProfileValidation>;
