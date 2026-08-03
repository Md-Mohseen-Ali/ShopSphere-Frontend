import apiClient from "./apiClient";


export const getPasswordResetRequests = (
  params = {}
) => {
  return apiClient.get(
    "/api/admin/password-reset-requests",
    {
      params,
    }
  );
};


export const approvePasswordReset = (
  resetId,
  remark = ""
) => {
  return apiClient.patch(
    `/api/admin/password-reset-requests/${resetId}/approve`,
    {
      remark,
    }
  );
};


export const rejectPasswordReset = (
  resetId,
  remark = ""
) => {
  return apiClient.patch(
    `/api/admin/password-reset-requests/${resetId}/reject`,
    {
      remark,
    }
  );
};