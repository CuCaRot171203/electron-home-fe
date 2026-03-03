/**
 * Biến môi trường - đọc từ .env (Vite: dùng prefix VITE_)
 * Dùng file này để gọi API và config dùng chung.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

export { API_BASE_URL }
