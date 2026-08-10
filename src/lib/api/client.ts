import { siteConfig } from "../config";

export class ApiError extends Error {
  status: number;
  detail: string;

  constructor(status: number, detail: string) {
    super(detail);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
  }
}

type TokenReader = () => string | null;
type RefreshHandler = () => Promise<boolean>;

let getAccessToken: TokenReader = () => null;
let refreshSession: RefreshHandler = async () => false;

export function configureApiClient(options: {
  getAccessToken: TokenReader;
  refreshSession: RefreshHandler;
}) {
  getAccessToken = options.getAccessToken;
  refreshSession = options.refreshSession;
}

function parseDetail(payload: unknown): string {
  if (!payload || typeof payload !== "object") return "Request failed";
  const detail = (payload as { detail?: unknown }).detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object" && "msg" in item) {
          return String((item as { msg: unknown }).msg);
        }
        return "Validation error";
      })
      .join(". ");
  }
  return "Request failed";
}

function buildUrl(path: string, params?: Record<string, string | number | boolean | undefined>) {
  const url = new URL(path.startsWith("http") ? path : `${siteConfig.apiUrl}${path}`);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  params?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  auth?: boolean;
  retry?: boolean;
}

export async function apiRequest<T>(
  path: string,
  { params, body, auth = true, retry = true, headers, ...init }: RequestOptions = {},
): Promise<T> {
  const requestHeaders = new Headers(headers);
  if (body !== undefined) {
    requestHeaders.set("Content-Type", "application/json");
  }
  if (auth) {
    const token = getAccessToken();
    if (token) requestHeaders.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(buildUrl(path, params), {
    ...init,
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 401 && auth && retry) {
    const refreshed = await refreshSession();
    if (refreshed) {
      return apiRequest<T>(path, { params, body, auth, retry: false, headers, ...init });
    }
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  const payload = text ? (JSON.parse(text) as unknown) : null;

  if (!response.ok) {
    throw new ApiError(response.status, parseDetail(payload));
  }

  return payload as T;
}

export function apiGet<T>(
  path: string,
  params?: Record<string, string | number | boolean | undefined>,
  auth = true,
) {
  return apiRequest<T>(path, { method: "GET", params, auth });
}

export function apiPost<T>(path: string, body?: unknown, auth = true) {
  return apiRequest<T>(path, { method: "POST", body, auth });
}

export function apiPatch<T>(path: string, body?: unknown, auth = true) {
  return apiRequest<T>(path, { method: "PATCH", body, auth });
}

export function apiDelete(path: string, auth = true) {
  return apiRequest<void>(path, { method: "DELETE", auth });
}
