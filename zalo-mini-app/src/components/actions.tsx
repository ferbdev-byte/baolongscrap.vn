import { MessageCircle, PhoneCall, Share2 } from "lucide-react";
import { HOTLINE_DISPLAY, SITE_URL } from "@/lib/config";
import { callHotline, chatZalo, share } from "@/lib/zalo";

// Hotline + Zalo chat + share, shown on every main screen like the website's CTA strip
export default function Actions() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button className="btn btn-cta col-span-2" onClick={callHotline}>
        <PhoneCall size={18} /> Gọi ngay: {HOTLINE_DISPLAY}
      </button>
      <button className="btn btn-outline" onClick={() => chatZalo("Xin chào Bảo Long Scrap, tôi cần tư vấn")}>
        <MessageCircle size={18} /> Chat Zalo
      </button>
      <button
        className="btn btn-outline"
        onClick={() =>
          share("Bảo Long Scrap", "Thu mua phế liệu & tiêu hủy tài liệu giá cao tại An Giang", `${SITE_URL}/social-banner.png`)
        }
      >
        <Share2 size={18} /> Chia sẻ
      </button>
    </div>
  );
}
