import { AxiosResponse } from 'axios';
import api from './api';

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  id: number;
  email: string;
  
}

export const loginUser = (
  email: string,
  password: string
): Promise<AxiosResponse<LoginResponse>> => {
  return api.post<LoginResponse>('/auth/login', { email, password });
};

export interface ForgotPasswordResponse {
  message: string;
}

export const forgotPassword = (
  email: string
): Promise<AxiosResponse<ForgotPasswordResponse>> => {
  return api.post<ForgotPasswordResponse>('/auth/forgot-password', { email });
};
