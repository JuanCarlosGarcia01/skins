import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001/api",
});

// Agrega el token automáticamente a cada request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Login
export const register = (username, password) =>
  API.post("/auth/register", { username, password });

export const login = (username, password) =>
  API.post("/auth/login", { username, password });

// Partidas
export const getMatches = () => API.get("/matches");
export const addMatch = (data) => API.post("/matches", data);
export const deleteMatch = (id) => API.delete(`/matches/${id}`);

// Favortios
export const getFavorites = () => API.get("/favorites");
export const toggleFavorite = (champion) =>
  API.post("/favorites/toggle", { champion });

// Para vincular la cuenta de riot
export const getRiotAccount = (gameName, tagLine) =>
  API.get(`/riot/account/${gameName}/${tagLine}`);