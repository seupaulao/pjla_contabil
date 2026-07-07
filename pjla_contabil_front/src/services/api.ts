const API_BASE = import.meta.env.VITE_API_BASE || '';

type ReqOptions = RequestInit & { query?: Record<string, any> };

async function request(path: string, opts: ReqOptions = {}) {
  // Allow `path` to be an absolute URL (e.g. full backend URL)
  // or a relative path that is appended to `API_BASE`.
  let url: URL;
  if (/^https?:\/\//i.test(path)) {
    url = new URL(path);
  } else {
    url = new URL((API_BASE + path), window.location.origin);
  }
  if (opts.query) {
    Object.entries(opts.query).forEach(([k, v]) => url.searchParams.append(k, String(v)));
  }

  const { query, body, ...fetchOpts } = opts;
  const init: RequestInit = {
    ...fetchOpts,
  };

  if (body !== undefined && body !== null) {
    init.headers = { 'Content-Type': 'application/json', ...(fetchOpts.headers || {}) };
    init.body = typeof body === 'string' ? body : JSON.stringify(body);
  } else if (fetchOpts.headers) {
    init.headers = fetchOpts.headers;
  }

  const res = await fetch(String(url), init);
  const text = await res.text();
  let data: any = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!res.ok) throw { status: res.status, data };
  return data;
}

export const api = {
  get: (path: string, query?: Record<string, any>) => request(path, { method: 'GET', query }),
  post: (path: string, body?: any) => request(path, { method: 'POST', body }),
  put: (path: string, body?: any) => request(path, { method: 'PUT', body }),
  del: (path: string) => request(path, { method: 'DELETE' }),
};

export default api;
