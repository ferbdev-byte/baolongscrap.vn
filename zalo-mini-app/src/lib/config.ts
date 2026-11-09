const env = import.meta.env;

export const SITE_URL = env.VITE_SITE_URL || "https://baolongscrap.vn";
export const SUPABASE_URL = env.VITE_SUPABASE_URL as string;
export const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY as string;
export const ZALO_OA_ID = env.VITE_ZALO_OA_ID as string | undefined;

export const HOTLINE = "0876789252";
export const HOTLINE_DISPLAY = "087.678.9252";
export const ZALO_URL = "https://zalo.me/0876789252";
export const EMAIL = "info@baolongscrap.vn";
export const ADDRESS = "A17-36A Khu Nam An Hòa, Phường Rạch Giá, Tỉnh An Giang";
export const POLICY_URL = `${SITE_URL}/chinh-sach-bao-mat`;
