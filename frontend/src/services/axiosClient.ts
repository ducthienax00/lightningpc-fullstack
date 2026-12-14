import axios, { InternalAxiosRequestConfig } from 'axios';

// === CẤU HÌNH AXIOS CLIENT TOÀN CỤC (TYPESCRIPT) ===
const axiosClient = axios.create({
  // Production: đặt VITE_API_URL (vd: https://lightningpc-api.onrender.com/api)
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Interceptor tự động gắn Bearer Token nếu có trong localStorage
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('lightning_pc_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor xử lý phản hồi từ server: trả về trực tiếp response.data
axiosClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('❌ Axios API Error:', error.response?.data || error.message);
    return Promise.reject(error.response?.data || error);
  }
);

export default axiosClient;
