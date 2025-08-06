import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.ecommerce.qafdev.com/api',
});

export default api;