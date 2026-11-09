import { followOA, getUserInfo, openChat, openPhone, openShareSheet, openWebview } from "zmp-sdk";
import { HOTLINE, POLICY_URL, SITE_URL, ZALO_OA_ID, ZALO_URL } from "./config";

export const callHotline = () => openPhone({ phoneNumber: HOTLINE });

export const chatZalo = (message?: string) =>
  ZALO_OA_ID
    ? openChat({ type: "oa", id: ZALO_OA_ID, message })
    : // openChat needs an OA id; until VITE_ZALO_OA_ID is set, open the hotline's Zalo profile.
      openWebview({ url: ZALO_URL });

// Only offered when an OA is configured
const OA = ZALO_OA_ID;
export const followBaoLong = OA ? () => followOA({ id: OA }) : undefined;

export const openPolicy = () => openWebview({ url: POLICY_URL });

// Shares a deep link back into this Mini App (path is a route inside the app)
export const share = (title = "Bảo Long Scrap", description = "Thu mua phế liệu & tiêu hủy tài liệu tại An Giang", thumbnail = `${SITE_URL}/social-banner.png`, path = "/") =>
  openShareSheet({ type: "zmp_deep_link", data: { title, description, thumbnail, path } });

// Asks the user (Zalo consent popup) for their Zalo display name; null if they decline.
export async function zaloName(): Promise<string | null> {
  try {
    const { userInfo } = await getUserInfo({ autoRequestPermission: true });
    return userInfo.name || null;
  } catch {
    return null;
  }
}
