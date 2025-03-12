import * as z from "zod";

const MAX_FILE_SIZE = Number(process.env.MAX_FILE_SIZE);
const ACCEPTED_FILE_TYPES = process.env.ACCEPTED_FILE_TYPES ?? [];

const englishRegex = /^[A-Za-z\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;
const georgianRegex = /^[ა-ჰ\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;

export const MovieValidation = z.object({
  title_en: z.string().regex(englishRegex, "Only English letters").nonempty(),
  title_ka: z.string().regex(georgianRegex, "Only Georgian letters").nonempty(),
  release_date: z.string().nonempty(),
  director_en: z
    .string()
    .regex(englishRegex, "Only English letters")
    .nonempty(),
  director_ka: z
    .string()
    .regex(georgianRegex, "Only Georgian letters")
    .nonempty(),
  description_en: z
    .string()
    .regex(englishRegex, "Only English letters")
    .nonempty(),
  description_ka: z
    .string()
    .regex(georgianRegex, "Only Georgian letters")
    .nonempty(),
  image: z.any(),
});

export const QuoteValidation = z.object({
  content_en: z.string().regex(englishRegex, "Only English letters").nonempty(),
  content_ka: z
    .string()
    .regex(georgianRegex, "Only Georgian letters")
    .nonempty(),
  image: z.any(),
});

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
    password_confirmation: z.string(),
  })
  .refine(
    ({ password, password_confirmation }) => password === password_confirmation,
    {
      message: "Passwords don't match",
      path: ["password_confirmation"],
    }
  );

export const UpdateProfileValidation = z
  .object({
    name: z
      .string()
      .max(15, { message: `Username must be maximum 15 characters long` })
      .refine(
        (val) => val === "" || val.length > 3,
        "Username must be at least 3 characters long"
      )
      .optional(),
    password: z
      .string()
      .max(15, { message: `Password must be maximum 15 characters long` })
      .refine(
        (val) => val === "" || val.length > 8,
        "Password must be at least 8 characters long"
      )
      .optional(),
    password_confirmation: z.string().optional(),
    avatar: z
      .any()
      .refine(
        (files) =>
          files.length === 0 ||
          ACCEPTED_FILE_TYPES.includes(files[0]?.type as never),
        "Invalid file type. Only JPEG, PNG, and WEBP are allowed."
      )
      .refine(
        (files) => files.length === 0 || files[0]?.size <= MAX_FILE_SIZE,
        "File must be less than 5MB"
      ),
  })
  .refine(
    ({ password, password_confirmation }) => password === password_confirmation,
    {
      message: "Passwords don't match",
      path: ["password_confirmation"],
    }
  );
