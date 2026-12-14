import createClient from "openapi-fetch";
import type { paths } from "./schema";
import { tokens } from "./tokens";

const baseUrl = `${typeof window === "undefined" ? "" : window.location.origin}/api`;

let refreshing: Promise<boolean> | null = null;

export function refreshSession(): Promise<boolean> {
  refreshing ??= doRefresh().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

async function doRefresh(): Promise<boolean> {
  try {
    const res = await fetch(`${baseUrl}/auth/refresh`, { method: "POST" });
    if (!res.ok) {
      tokens.clear();
      return false;
    }
    const { accessToken } = (await res.json()) as { accessToken: string };
    tokens.set(accessToken);
    return true;
  } catch {
    return false;
  }
}

const NO_RETRY_PATHS = new Set([
  "/api/auth/login",
  "/api/auth/register",
  "/api/auth/refresh",
  "/api/auth/logout",
]);

async function authFetch(request: Request): Promise<Response> {
  const retry = request.clone();

  const access = tokens.getAccess();
  if (access) request.headers.set("Authorization", `Bearer ${access}`);

  const response = await fetch(request);
  const { pathname } = new URL(request.url);
  if (response.status !== 401 || NO_RETRY_PATHS.has(pathname)) return response;

  if (!(await refreshSession())) return response;

  retry.headers.set("Authorization", `Bearer ${tokens.getAccess()}`);
  return fetch(retry);
}

export const api = createClient<paths>({ baseUrl, fetch: authFetch });
