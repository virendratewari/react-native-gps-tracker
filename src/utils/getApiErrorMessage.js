/**
 * Extracts a human-readable error message from an RTK Query error object.
 */
export const getApiErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {
  if (!error) return "";

  if (typeof error === "string") return error;

  const data = error.data;
  if (typeof data === "string" && data.trim()) return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;

  if (error.error) return error.error;
  if (error.message) return error.message;

  return fallback;
};
