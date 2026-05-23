import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Products ─────────────────────────────────────────────────────────────────
export const getProducts = (params = {}) =>
  api.get('/products', { params }).then((r) => r.data);

export const getProduct = (id) =>
  api.get(`/products/${id}`).then((r) => r.data);

// ─── Collections ──────────────────────────────────────────────────────────────
export const getCollections = () =>
  api.get('/collections').then((r) => r.data);

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const login = (data) =>
  api.post('/auth/login', data).then((r) => r.data);

export const register = (data) =>
  api.post('/auth/register', data).then((r) => r.data);

export const getProfile = () =>
  api.get('/auth/profile').then((r) => r.data);

// ─── Orders ───────────────────────────────────────────────────────────────────
export const placeOrder = (data) =>
  api.post('/orders', data).then((r) => r.data);

export const getMyOrders = () =>
  api.get('/orders/my').then((r) => r.data);

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const getTestimonials = () =>
  api.get('/testimonials').then((r) => r.data);

// ─── Newsletter ───────────────────────────────────────────────────────────────
export const subscribeNewsletter = (email) =>
  api.post('/newsletter/subscribe', { email }).then((r) => r.data);

export default api;
