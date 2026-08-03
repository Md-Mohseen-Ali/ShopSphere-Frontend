
import apiClient from "./apiClient";

/* =========================
   CUSTOMERS
========================= */

export const getCustomers = () => {
  return apiClient.get(
    "/api/admin/customers"
  );
};

export const getCustomerById = (
  userId
) => {
  return apiClient.get(
    `/api/admin/customers/${userId}`
  );
};

export const blockCustomer = (
  userId
) => {
  return apiClient.patch(
    `/api/admin/customers/${userId}/block`
  );
};

export const unblockCustomer = (
  userId
) => {
  return apiClient.patch(
    `/api/admin/customers/${userId}/unblock`
  );
};