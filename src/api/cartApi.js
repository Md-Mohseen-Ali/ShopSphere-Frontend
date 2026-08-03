
import apiClient from "./apiClient";

export const getCart = () => {
  return apiClient.get("/api/cart");
};

export const addToCart = (
  productId,
  quantity
) => {
  return apiClient.post(
    "/api/cart/items",
    {
      productId,
      quantity,
    }
  );
};

export const updateCartItem = (
  cartItemId,
  quantity
) => {
  return apiClient.put(
    `/api/cart/items/${cartItemId}`,
    {
      quantity,
    }
  );
};

export const removeCartItem = (
  cartItemId
) => {
  return apiClient.delete(
    `/api/cart/items/${cartItemId}`
  );
};

export const clearCart = () => {
  return apiClient.delete("/api/cart");
};