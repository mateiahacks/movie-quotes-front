import axios, { AxiosError } from "axios";

const instance = axios.create({
  baseURL: process.env.BACKEND_URL,
  withCredentials: true,
  withXSRFToken: true,
});

instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    throw error;
  }
);

export default instance;
