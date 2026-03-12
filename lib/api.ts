/**
 * Client API — Le Shopayado (le-shopayado-lyon)
 */
const BASE = process.env.NEXT_PUBLIC_BACKEND_URL || "";
const SITE_ID = process.env.NEXT_PUBLIC_SITE_ID || "le-shopayado-lyon";

export async function api<T>(
  path: string,
  options?: Omit<RequestInit, "body"> & { body?: unknown }
): Promise<T> {
  const { body, ...rest } = options ?? {};
  const res = await fetch(`${BASE}${path}`, {
    ...rest,
    headers: { "Content-Type": "application/json", ...rest.headers },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error((err as { error?: string }).error || res.statusText);
  }
  return res.json() as Promise<T>;
}

export function postContact(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  return api<{ ok: boolean }>("/api/contact", {
    method: "POST",
    body: { site_id: SITE_ID, ...data },
  });
}

export { SITE_ID };
