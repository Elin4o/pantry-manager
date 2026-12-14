import type { AuthError } from "./auth-provider";

export const AUTH_ERROR_MESSAGES: Record<AuthError, string> = {
  invalid_credentials: "Incorrect email or password",
  email_taken: "This email is already registered",
  invalid_data: "Invalid data",
  too_many_requests: "Too many attempts. Try again in a minute.",
  unknown: "Something went wrong. Please try again.",
};
