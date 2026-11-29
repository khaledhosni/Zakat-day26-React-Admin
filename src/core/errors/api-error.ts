import axios from "axios";
export function errorMessage(error: unknown): string {
  if (!axios.isAxiosError(error))
    return error instanceof Error ? error.message : "Unexpected error.";
  if (error.code === "ECONNABORTED")
    return "Request timed out. Please try again.";
  if (!error.response)
    return "Cannot reach the backend. Check your connection and API URL.";
  const status = error.response.status;
  const message = error.response.data?.message;
  if (status >= 500) return "Server error. Please try again later.";
  if (Array.isArray(message)) return message.join(" • ");
  if (typeof message === "string" && message) return message;
  return (
    (
      {
        400: "Invalid request.",
        401: "Authentication required.",
        403: "Access denied.",
        404: "Resource not found.",
        409: "Conflict.",
      } as Record<number, string>
    )[status] || "Request failed."
  );
}
