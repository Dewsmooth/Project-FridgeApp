// app/src/config.js หรือที่โปรเจกต์ของคุณอ้างอยู่
// หมายเหตุ: ปรับ BASE_URL ให้ตรงกับเซิร์ฟเวอร์ของคุณ
const HOST = 'http://192.168.35.252:80';


const BASE_URL = `${HOST}/fridge_app`;
const ADMIN_BASE = `${HOST}/admin`;

const API = {
  BASE_URL,
  ADMIN_BASE,

  GG: `${BASE_URL}/ingredient/get_ingredients.php`,
  // ---------- Users / Profile ----------
}

// helper สำหรับต่อ query string
export const buildQuery = (params = {}) =>
  Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");

export default API;
