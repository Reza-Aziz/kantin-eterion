import axios from "axios";

const api = axios.create({ baseURL: "/api" });

// attach token if available
api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

// handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      // redirect to login
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;
