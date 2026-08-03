import apiClient from "./apiClient";


export const getReactivationRequests = (
  params = {}
) => {
  return apiClient.get(
    "/api/admin/reactivation-requests",
    {
      params,
    }
  );
};


export const approveReactivation = (
  requestId,
  remark = ""
) => {
  return apiClient.patch(
    `/api/admin/reactivation-requests/${requestId}/approve`,
    {
      remark,
    }
  );
};


export const rejectReactivation = (
  requestId,
  remark = ""
) => {
  return apiClient.patch(
    `/api/admin/reactivation-requests/${requestId}/reject`,
    {
      remark,
    }
  );
};