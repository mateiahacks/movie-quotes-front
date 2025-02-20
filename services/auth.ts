import {
  ForgotPasswordFormFields,
  LoginFormFields,
  RegisterFormFields,
  ResetPasswordFormFields,
} from "@/types";
import axios from "./axios";
import { AxiosResponse } from "axios";
import { User } from "@/types";

export const initializeCsrf = async () => {
  await axios.get("/sanctum/csrf-cookie");
};

export const register = async (
  data: RegisterFormFields
): Promise<AxiosResponse<User>> => {
  await initializeCsrf();

  return await axios.post("/api/register", data);
};

export const login = async (
  data: LoginFormFields
): Promise<AxiosResponse<User>> => {
  await initializeCsrf();

  return await axios.post("/api/login", data);
};

export const logout = async () => {
  await initializeCsrf();

  return await axios.post("/api/logout");
};

export const getUser = async () => {
  return await axios.get("/api/user");
};

export const verifyEmail = async (url: string): Promise<AxiosResponse> => {
  return await axios.get(url);
};

export const sendVerificationLink = async (): Promise<AxiosResponse> => {
  return await axios.post("/api/email/verification-notification");
};

export const forgotPassword = async (data: ForgotPasswordFormFields) => {
  await initializeCsrf();

  return await axios.post("/api/forgot-password", data);
};

export const resetPassword = async (data: ResetPasswordFormFields) => {
  await initializeCsrf();

  return await axios.post("/api/reset-password", data);
};

export const updateProfile = async (data: FormData) => {
  await initializeCsrf();

  return await axios.post("/api/profile/update", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
