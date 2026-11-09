import { openChat, openPhone, openShareSheet, openWebview } from "zmp-sdk";
import { HOTLINE, ZALO_OA_ID, ZALO_URL } from "./config";

export const callHotline = () => openPhone({ phoneNumber: HOTLINE });

export const chatZalo = (message?: string) =>
  ZALO_OA_ID
    ? openChat({ type: "oa", id: ZALO_OA_ID, message })
    : // openChat needs an OA id; until VITE_ZALO_OA_ID is set, open the hotline's Zalo profile.
      openWebview({ url: ZALO_URL });

// Shares a deep link back into this Mini App (path is a route inside the app)
export const share = (title: string, description: string, thumbnail: string, path = "/") =>
  openShareSheet({ type: "zmp_deep_link", data: { title, description, thumbnail, path } });
