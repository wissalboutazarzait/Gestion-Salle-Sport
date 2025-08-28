import axios, { AxiosResponse } from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.1.22:8787/api/v1', 
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const getData = <T>(endpoint: string): Promise<AxiosResponse<T>> => {
  return api.get<T>(endpoint);
};

export const createData = <T>(endpoint: string, data: unknown): Promise<AxiosResponse<T>> => {
  return api.post<T>(endpoint, data);
};

export const updateData = <T>(endpoint: string, data: unknown): Promise<AxiosResponse<T>> => {
  return api.put<T>(endpoint, data);
};

export const deleteData = <T>(endpoint: string): Promise<AxiosResponse<T>> => {
  return api.delete<T>(endpoint);
};

export default api;
