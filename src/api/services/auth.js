import api from "../api";
import endpoints from "../endpoint";

export const register = async (data) => {
  const response = await api.post(endpoints.auth.register, data);
  return response.data;
};

export const verifyOTP = async (data) => {
  const response = await api.post(endpoints.auth.verifyOTP, data);
  return response.data;
};

export const login = async (data) => {
  const response = await api.post(endpoints.auth.login, data);
  return response.data;
};

export const logout = async () => {
  const response = await api.post(endpoints.auth.logout);
  return response.data;
};

export const authenticated = async () => {
  const response = await api.get(endpoints.auth.authenticated);
  return response.data;
};

export const me = async () => {
  const response = await api.get(endpoints.auth.me);
  return response.data;
};
