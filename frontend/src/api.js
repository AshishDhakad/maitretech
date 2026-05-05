
const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("auth_token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || data.error || "Request failed");
  }

  return data;
}

// Auth
export const authAPI = {
  register: (name, email, password) =>
    apiFetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email, password) =>
    apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    apiFetch("/api/auth/logout", { method: "POST" }),

  me: () => apiFetch("/api/auth/me"),
};

// Products
export const productsAPI = {
  getAll: () => apiFetch("/api/products"),
  getById: (id) => apiFetch(`/api/products/${id}`),
};

// Cart
export const cartAPI = {
  get: () => apiFetch("/api/cart"),

  add: (productId, quantity = 1) =>
    apiFetch("/api/cart/add", {
      method: "POST",
      body: JSON.stringify({ productId, quantity }),
    }),

  update: (productId, quantity) =>
    apiFetch("/api/cart/update", {
      method: "PUT",
      body: JSON.stringify({ productId, quantity }),
    }),

  remove: (productId) =>
    apiFetch(`/api/cart/remove/${productId}`, { method: "DELETE" }),

  clear: () => apiFetch("/api/cart/clear", { method: "DELETE" }),
};

// Orders
export const ordersAPI = {
  checkout: (items) =>
    apiFetch("/api/orders/checkout", {
      method: "POST",
      body: JSON.stringify({ items }),
    }),

  getAll: () => apiFetch("/api/orders"),
  getById: (id) => apiFetch(`/api/orders/${id}`),
};
