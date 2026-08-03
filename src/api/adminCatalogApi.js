import apiClient from "./apiClient";


/* =========================
   CATEGORIES
========================= */

export const getCategories = () => {
  return apiClient.get(
    "/api/catalog/categories"
  );
};


export const createCategory = (data) => {
  return apiClient.post(
    "/api/admin/catalog/categories",
    data
  );
};


/* =========================
   PRODUCTS
========================= */

export const createProduct = (data) => {
  return apiClient.post(
    "/api/admin/catalog/products",
    data
  );
};


export const updateProduct = (
  productId,
  data
) => {
  return apiClient.put(
    `/api/admin/catalog/products/${productId}`,
    data
  );
};


export const deleteProduct = (
  productId
) => {
  return apiClient.delete(
    `/api/admin/catalog/products/${productId}`
  );
};