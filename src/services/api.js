import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Rugs ──────────────────────────────────────────────────
export const getRugs = (params) => API.get('/rugs', { params });
export const getFeaturedRugs = () => API.get('/rugs/featured');
export const getRugById = (id) => API.get(`/rugs/${id}`);
export const createRug = (data) => API.post('/rugs', data);
export const updateRug = (id, data) => API.put(`/rugs/${id}`, data);
export const deleteRug = (id) => API.delete(`/rugs/${id}`);

// ── Collections ───────────────────────────────────────────
export const getCollections = () => API.get('/collections');
export const createCollection = (data) => API.post('/collections', data);
export const updateCollection = (id, data) => API.put(`/collections/${id}`, data);
export const deleteCollection = (id) => API.delete(`/collections/${id}`);

// ── Auth ──────────────────────────────────────────────────
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const updateProfile = (data) => API.put('/auth/profile', data);
export const toggleWishlist = (rugId) => API.put(`/auth/wishlist/${rugId}`);

// ── Orders ────────────────────────────────────────────────
export const placeOrder = (data) => API.post('/orders', data);
export const getMyOrders = () => API.get('/orders/my');
export const getAllOrders = () => API.get('/orders');
export const updateOrderStatus = (id, status) => API.put(`/orders/${id}/status`, { status });

// ── Reviews ───────────────────────────────────────────────
export const getReviewsForRug = (rugId) => API.get(`/reviews/rug/${rugId}`);
export const postReview = (data) => API.post('/reviews', data);

// ── Newsletter ────────────────────────────────────────────
export const subscribeNewsletter = (email) => API.post('/newsletter/subscribe', { email });

export default API;
