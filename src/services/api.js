import axios from "axios";

const api = axios.create({
  baseURL: "https://jobbackend-5uen.onrender.com"
});

export default api;