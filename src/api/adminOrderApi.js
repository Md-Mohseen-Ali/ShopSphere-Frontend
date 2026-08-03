import apiClient from "./apiClient";


export const getAdminOrders = (
  params = {}
) => {
  return apiClient.get(
    "/api/admin/orders",
    {
      params,
    }
  );
};


export const updateOrderStatus = (
  orderId,
  status
) => {
  return apiClient.patch(
    `/api/admin/orders/${orderId}/status`,
    {
      status,
    }
  );
};