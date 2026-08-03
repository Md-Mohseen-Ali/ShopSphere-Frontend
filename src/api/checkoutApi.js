
import apiClient from "./apiClient";

export const getCheckoutSummary = (
  addressId
) => {
  return apiClient.get(
    "/api/checkout/summary",
    {
      params: {
        addressId,
      },
    }
  );
};