export type ApiPage<T> = { data: T[]; pagination: { limit: number; hasMore: boolean; nextCursor: string | null; total?: number } };

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`/backend/api/v1/${path.replace(/^\//, "")}`, {
    ...init,
    credentials: "same-origin",
    cache: "no-store",
    headers: { "content-type": "application/json", ...init.headers },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || `ERP API request failed (${response.status})`);
  return payload as T;
}

export const api = {
  login: (email: string, password: string) => request<{ user: { sub: string; name: string; email: string; role: string } }>("auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (name: string, email: string, password: string) => request<{ user: { id: string; name: string; email: string; role: string } }>("auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) }),
  forgotPassword: (email: string) => request<{ message: string; resetToken?: string }>("auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) }),
  resetPassword: (token: string, password: string) => request<{ message: string }>("auth/reset-password", { method: "POST", body: JSON.stringify({ token, password }) }),
  me: () => request<{ user: { sub: string; name: string; email: string; role: string } }>("auth/me"),
  logout: () => request<{ success: boolean }>("auth/logout", { method: "POST" }),
  list: <T>(kind: string, params: Record<string, string | number | undefined> = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => { if (value !== undefined && value !== "") query.set(key, String(value)); });
    return request<ApiPage<T>>(`records/${encodeURIComponent(kind)}${query.size ? `?${query}` : ""}`);
  },
  listAll: async <T>(kind: string, maxRecords = 5000) => {
    const records: T[] = [];
    let after: string | undefined;
    do {
      const page = await api.list<T>(kind, { limit: 100, after });
      records.push(...page.data);
      after = page.pagination.hasMore ? page.pagination.nextCursor || undefined : undefined;
    } while (after && records.length < maxRecords);
    return records.slice(0, maxRecords);
  },
  create: <T>(kind: string, data: Record<string, unknown>) => request<{ data: T }>(`records/${encodeURIComponent(kind)}`, { method: "POST", body: JSON.stringify({ data }) }),
  update: <T>(kind: string, id: string, data: Record<string, unknown>) => request<{ data: T }>(`records/${encodeURIComponent(kind)}/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify({ data }) }),
  remove: (kind: string, id: string) => request<{ data: { id: string; deleted: boolean } }>(`records/${encodeURIComponent(kind)}/${encodeURIComponent(id)}`, { method: "DELETE" }),
  action: <T>(kind: string, id: string, action: string) => request<{ data: T }>(`records/${encodeURIComponent(kind)}/${encodeURIComponent(id)}/actions`, { method: "POST", body: JSON.stringify({ action }) }),
  dashboard: () => request<{ data: Record<string, any> }>("dashboard"),
};
