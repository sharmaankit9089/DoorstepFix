import axios from "axios";

export const API = `${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000'}/api`;

export const apiClient = axios.create({ baseURL: API });

export const adminClient = () => {
  const token = localStorage.getItem("doorstep_admin_token");
  return axios.create({
    baseURL: API,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
};
