import apiClient from "./apiClient";

export const getProducts = (params = {}) => {
  return apiClient.get(
    "/api/catalog/products",
    {
      params,
    }
  );
};

export const getProductById = (productId) => {
  return apiClient.get(
    `/api/catalog/products/${productId}`
  );
};

export const getCategories = () => {
  return apiClient.get(
    "/api/catalog/categories"
  );
};