
import apiClient from "./apiClient";

export const getProductReviews = (
  productId
) => {
  return apiClient.get(
    `/api/reviews/products/${productId}`
  );
};

export const createReview = (
  productId,
  data
) => {
  return apiClient.post(
    `/api/reviews/products/${productId}`,
    data
  );
};

export const updateReview = (
  productId,
  data
) => {
  return apiClient.patch(
    `/api/reviews/products/${productId}`,
    data
  );
};