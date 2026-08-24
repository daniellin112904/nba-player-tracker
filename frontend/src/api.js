import axios from "axios";

// all api calls go through here — points to our express backend
const api = axios.create({
  baseURL: "http://localhost:5000",
});

// automatically attach the JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
