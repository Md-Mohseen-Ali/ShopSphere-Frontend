
import apiClient from "./apiClient";

export const getRecommendations = () => {
  return apiClient.get(
    "/api/recommendations"
  );
};