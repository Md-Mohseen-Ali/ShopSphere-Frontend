
import apiClient from "./apiClient";

export const placeOrder = (
  addressId
) => {
  return apiClient.post(
    "/api/orders",
    {
      addressId,
    }
  );
};

export const getMyOrders = () => {
  return apiClient.get("/api/orders");
};

export const getOrderById = (
  orderId
) => {
  return apiClient.get(
    `/api/orders/${orderId}`
  );
};

export const cancelOrder = (
  orderId
) => {
  return apiClient.patch(
    `/api/orders/${orderId}/cancel`
  );
};