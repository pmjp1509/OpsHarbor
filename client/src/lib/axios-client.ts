import axios from "axios";
import { CustomError } from "@/types/custom-error.type";

const baseURL = import.meta.env.VITE_API_BASE_URL;

const API = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 10000,
});

API.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const requestError = axios.isAxiosError(error) ? error : null;
    const response = requestError?.response;
    const data = response?.data as
      | { message?: unknown; errorCode?: unknown }
      | string
      | undefined;

    if (response?.status === 401 && data === "Unauthorized") {
      window.location.href = "/";
    }

    const message =
      typeof data === "object" && data !== null && typeof data.message === "string"
        ? data.message
        : typeof data === "string"
          ? data
          : error instanceof Error
            ? error.message
            : "The request could not be completed.";

    const customError = new Error(message) as CustomError;
    customError.errorCode =
      typeof data === "object" && data !== null && typeof data.errorCode === "string"
        ? data.errorCode
        : "UNKNOWN_ERROR";

    return Promise.reject(customError);
  }
);

export default API;
