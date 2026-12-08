import { isAxiosError } from "axios";

// FastAPI sends `detail` as a string for handled errors and as a list of
// { msg } objects for validation (422) errors.
export const getApiErrorMessage = (
  error: unknown,
  fallback: string,
): string => {
  const detail: unknown = isAxiosError(error)
    ? error.response?.data?.detail
    : undefined;
  if (typeof detail === "string" && detail) return detail;
  if (Array.isArray(detail) && typeof detail[0]?.msg === "string")
    return detail[0].msg;
  return fallback;
};
