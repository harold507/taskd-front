const BASE_URL = `${process.env.API_URL}/api/v1`;

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message?: string };

export async function apiClient<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResult<T>> {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
      cache: 'no-store',
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = Array.isArray(body.message) ? body.message[0] : body.message;
      return { ok: false, status: res.status, message: msg };
    }
    return { ok: true, data: body as T };
  } catch {
    return { ok: false, status: 0, message: 'Erreur de connexion au serveur' };
  }
}