
import apiClient from "./apiClient";

export const getWishlist = () => {
  return apiClient.get(
    "/api/wishlist"
  );
};

export const addToWishlist = (
  productId
) => {
  return apiClient.post(
    `/api/wishlist/products/${productId}`
  );
};

export const removeFromWishlist = (
  productId
) => {
  return apiClient.delete(
    `/api/wishlist/products/${productId}`
  );
};