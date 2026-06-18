import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({ baseURL: API });

api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("jf_admin_token") : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const adminLogin = async (email, password) => {
  const { data } = await api.post("/auth/login", { email, password });
  localStorage.setItem("jf_admin_token", data.token);
  localStorage.setItem("jf_admin_email", data.email);
  return data;
};

export const adminLogout = () => {
  localStorage.removeItem("jf_admin_token");
  localStorage.removeItem("jf_admin_email");
};

export const isAdminAuthed = () => !!localStorage.getItem("jf_admin_token");
