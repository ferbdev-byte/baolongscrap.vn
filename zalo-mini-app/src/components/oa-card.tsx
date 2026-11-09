import { Avatar, Box, Text } from "zmp-ui";

import { chatZalo, followBaoLong } from "@/lib/zalo";
import logo from "@/static/logo.png";

// "Follow the OA" card shown under the title on every tab; falls back to chat until an OA id is configured.
export default function OACard() {
  return (
    <Box className="oa-card">
      <Avatar src={logo} size={48} />
      <Box className="min-w-0 flex-1">
        <Text.Title size="small" className="text-primary">
          Bảo Long Scrap
        </Text.Title>
        <Text size="xSmall" className="text-muted">
          {followBaoLong ? "Quan tâm OA để nhận báo giá & tin thu mua" : "Chat Zalo để được tư vấn, báo giá nhanh"}
        </Text>
      </Box>
      <button className="oa-btn pressable" onClick={followBaoLong ?? (() => chatZalo("Xin chào Bảo Long Scrap, tôi cần tư vấn"))}>
        {followBaoLong ? "Quan tâm" : "Chat"}
      </button>
    </Box>
  );
}
