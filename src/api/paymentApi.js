
import apiClient from "./apiClient";

export const processPayment = (
  orderId,
  paymentMethod = "CARD"
) => {
  return apiClient.post(
    "/api/payments",
    {
      orderId,
      paymentMethod,
    }
  );
};

export const simulatePayment = (
  paymentId,
  outcome
) => {
  return apiClient.post(
    `/api/payments/${paymentId}/simulate`,
    {
      outcome,
    }
  );
};

export const getPayment = (
  paymentId
) => {
  return apiClient.get(
    `/api/payments/${paymentId}`
  );
};

export const getPaymentsForOrder = (
  orderId
) => {
  return apiClient.get(
    `/api/payments/order/${orderId}`
  );
};