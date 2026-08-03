
export const getApiError = (
  error,
  fallback = "Something went wrong"
) => {
  if (!error.response) {
    return "Unable to connect to the server";
  }

  const data = error.response.data;

  if (data?.message) {
    return data.message;
  }

  if (data?.error) {
    return data.error;
  }

  return fallback;
};