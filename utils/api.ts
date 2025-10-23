import axios from "axios";

// ⚠️ เปลี่ยน IP ให้ตรงกับเครื่องที่รัน XAMPP
export const API_URL = "http://192.168.35.252/fridge_app";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

export default api;
