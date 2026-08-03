
import apiClient from "./apiClient";

export const loginRequest = (credentials) => {
  return apiClient.post(
    "/api/auth/login",
    credentials
  );
};

export const registerRequest = (data) => {
  return apiClient.post(
    "/api/auth/register",
    data
  );
};

export const logoutRequest = () => {
  return apiClient.post(
    "/api/auth/logout"
  );
};