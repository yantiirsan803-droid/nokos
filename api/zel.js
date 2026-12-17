const BASE = "https://smsku.zelapi.eu.cc/api";
const ALLOWED = ["services", "countries", "request_number", "latest_otp", "release_number", "my_numbers"];

export default async function handler(req, res) {
  const { path, ...rest } = req.query;
  if (!ALLOWED.includes(path)) return res.status(400).json({ error: "invalid path" });

  const qs = new URLSearchParams(rest).toString();
  const url = `${BASE}/${path}${qs ? "?" + qs : ""}`;
  try {
    const r = await fetch(url, {
      method: req.method === "POST" ? "POST" : "GET",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: req.method === "POST" ? JSON.stringify(req.body || {}) : undefined,
      cache: "no-store",
    });
    const data = await r.json();
    res.setHeader("Cache-Control", "no-store");
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
