import api from "./api";

const API_URL = import.meta.env.VITE_AUTH_API;

// asynchronous function

const login = async (email, password) => {
  const response = await api.post(API_URL + "/signin", { email, password });
  // saving user data to local storage
  if (!response.data.token) {
    return response;
  }

  ToKenService.setUser(response.data);
  return response;
};

const logout = () => {
  ToKenService.removeUser();
};

const AuthService = {
  login,
  logout,
};

export default AuthService;
