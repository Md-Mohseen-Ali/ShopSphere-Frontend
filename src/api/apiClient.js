import axios from "axios";

import {
  clearAuthStorage,
  getToken,
} from "../utils/authStorage";


const configuredApiBaseUrl =
  import.meta.env.VITE_API_BASE_URL?.trim();

if (!configuredApiBaseUrl && import.meta.env.PROD) {
  throw new Error(
    "VITE_API_BASE_URL must be configured for production builds."
  );
}

const apiClient = axios.create({
  baseURL: configuredApiBaseUrl || "http://localhost:8080",

  headers: {
    "Content-Type": "application/json",
  },
});


/* =========================
   REQUEST INTERCEPTOR
========================= */

apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) =>
    Promise.reject(error)
);


/* =========================
   RESPONSE INTERCEPTOR
========================= */

apiClient.interceptors.response.use(
  (response) => response,

  (error) => {
    const status =
      error.response?.status;

    /*
     * A failed login can legitimately
     * return 401, so don't treat it as
     * an expired existing session.
     */
    const isLoginRequest =
      error.config?.url?.includes(
        "/api/auth/login"
      );

    /*
     * 401 = authentication is no longer valid.
     *
     * Clear the stored authentication and
     * notify AuthContext.
     *
     * IMPORTANT:
     * 403 must NOT be handled here.
     * It means the authenticated user does
     * not have permission for the operation.
     */
    if (
      status === 401 &&
      getToken() &&
      !isLoginRequest
    ) {
      clearAuthStorage();

      window.dispatchEvent(
        new Event(
          "shopsphere:session-expired"
        )
      );
    }

    return Promise.reject(error);
  }
);


export default apiClient;