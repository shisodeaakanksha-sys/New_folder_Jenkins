import api from "./axios";

export const authApi = {
  login: (data) => api.post("/auth/login", data),

  register: (data) => api.post("/users/register", data),
};
