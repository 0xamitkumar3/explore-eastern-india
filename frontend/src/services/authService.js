import api from "./api";

export const loginAdmin = async (username, password) => {
  const response = await api.post("/admin/auth/login", {
    username,
    password,
  });

  return response.data;
};
