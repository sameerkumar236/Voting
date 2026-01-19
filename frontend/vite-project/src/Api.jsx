import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",   // 👈 yaha URL fix kar lo
});

export default api;
