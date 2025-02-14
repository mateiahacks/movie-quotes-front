import * as z from "zod";

export const RegisterValidation = z
  .object({
    name: z
      .string()
      .max(15, { message: `Name must be maximum 15 characters long` })
      .min(3, { message: `Name must be at least 3 characters long` }),
    email: z.string().email({ message: "Must be email format" }),
    password: z
      .string()
      .max(15, { message: `Password must be maximum 15 characters long` })
      .min(8, { message: "Password must be at least 8 characters long" }),
    password_confirmation: z
      .string()
      .min(8, { message: "Password must be at least 8 characters long" }),
  })
  .refine(
    ({ password, password_confirmation }) => password === password_confirmation,
    {
      message: "Passwords don't match",
      path: ["password_confirmation"],
    }
  );

export const LoginValidation = z.object({
  login: z
    .string()
    .max(15, { message: `Name must be maximum 15 characters long` })
    .min(3, { message: `Name must be at least 3 characters long` }),
  password: z
    .string()
    .max(15, { message: `Password must be maximum 15 characters long` })
    .min(8, { message: "Password must be at least 8 characters long" }),
  remember: z.boolean(),
});

export const ForgotPasswordValidation = z.object({
  email: z.string().email({ message: "Must be email format" }),
});

export const ResetPasswordValidation = z
  .object({
    password: z
      .string()
      .max(15, { message: `Password must be maximum 15 characters long` })
      .min(8, { message: "Password must be at least 8 characters long" }),
    password_confirmation: z
      .string()
      .max(15, { message: `Password must be maximum 15 characters long` })
      .min(8, { message: "Password must be at least 8 characters long" }),
  })
  .refine(
    ({ password, password_confirmation }) => password === password_confirmation,
    {
      message: "Passwords don't match",
      path: ["password_confirmation"],
    }
  );
