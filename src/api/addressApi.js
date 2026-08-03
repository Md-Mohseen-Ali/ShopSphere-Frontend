
import apiClient from "./apiClient";

export const getAddresses = () => {
  return apiClient.get("/api/addresses");
};

export const createAddress = (address) => {
  return apiClient.post(
    "/api/addresses",
    address
  );
};