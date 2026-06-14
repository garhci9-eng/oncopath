const BASE = "/api";

async function get(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export const api = {
  meta: () => get("/meta"),
  cancerTypes: () => get("/cancer-types"),
  cancerDetail: (code) => get(`/cancer-types/${code}`),
  protocol: (code) => get(`/protocols/${code}`),
  drug: (code) => get(`/drugs/${code}`),
};
