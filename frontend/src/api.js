import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' });

export const fetchProducts = (q) => API.get('/products', { params: q }).then(r => r.data);
export const login = (body) => API.post('/auth/login', body).then(r => r.data);
export const register = (body) => API.post('/auth/register', body).then(r => r.data);
export default API;
