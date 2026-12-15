/* API helper: every page gets its data from the back-end with fetch(). */
const API_BASE = window.API_BASE || (location.port === "5000" ? "/api" : "http://localhost:5000/api");

async function api(path, options = {}) {
  let res;
  try {
    res = await fetch(API_BASE + path, {
      headers: { "Content-Type": "application/json" },
      ...options,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
  } catch (e) {
    throw new Error("Cannot reach the server. Is it running?");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed (" + res.status + ")");
  return data;
}

// Items = artifacts (main collection)
const Items = {
  list: (params = {}) => {
    const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v && v !== "All")).toString();
    return api("/items" + (q ? "?" + q : ""));
  },
  get: id => api("/items/" + encodeURIComponent(id)),
  create: body => api("/items", { method: "POST", body }),
  update: (id, body) => api("/items/" + encodeURIComponent(id), { method: "PUT", body }),
  remove: id => api("/items/" + encodeURIComponent(id), { method: "DELETE" })
};

// Bookings = second collection, created by visitors
const Bookings = {
  list: () => api("/bookings"),
  create: body => api("/bookings", { method: "POST", body }),
  update: (id, body) => api("/bookings/" + encodeURIComponent(id), { method: "PUT", body }),
  remove: id => api("/bookings/" + encodeURIComponent(id), { method: "DELETE" })
};
