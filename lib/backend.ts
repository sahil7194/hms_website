// Calls to the AarogyaBuddy backend. Import only from server code: it reads WEBSITE_API_KEY.

/**
 * POSTs to ${BACKEND_API_URL}/website/… with the shared key. Returns null when the backend is not
 * configured, cannot be reached or refuses, so callers must handle failure; the reason is logged without the body.
 */
export async function postToBackend<T>(path: string, body: object = {}): Promise<{ data: T } | null> {
  const base = process.env.BACKEND_API_URL?.trim().replace(/\/+$/, '');
  const key = process.env.WEBSITE_API_KEY?.trim();
  if (!base || !key) {
    console.error('[backend] BACKEND_API_URL and WEBSITE_API_KEY must both be set.');
    return null;
  }
  try {
    const res = await fetch(`${base}/website${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Website-Key': key },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    const json = (await res.json()) as { message?: string; data?: T; errors?: Record<string, string[]> };
    if (res.ok) return { data: json.data as T };
    console.error('[backend] refused', { path, status: res.status, message: json.message, fields: Object.keys(json.errors ?? {}) });
  } catch (err) {
    console.error('[backend] request failed', { path, error: err instanceof Error ? err.name : 'unknown' });
  }
  return null;
}
