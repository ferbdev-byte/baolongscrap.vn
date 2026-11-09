import { BriefcaseBusiness, ChevronRight, LayoutGrid, Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { Avatar, Box, Button, Header, List, Page, Text, useNavigate } from "zmp-ui";

import { CATEGORIES } from "@/data/materials";
import { ADDRESS, EMAIL, HOTLINE_DISPLAY } from "@/lib/config";
import { callHotline, chatZalo, followBaoLong, share } from "@/lib/zalo";
import logo from "@/static/logo.png";

// Same promises as the website hero (src/components/sections/ModernHeroSection.js)
const TRUST = ["Thu gom miễn phí", "Thanh toán nhanh", "Giá cao"];
const STEPS = ["Gửi yêu cầu báo giá", "Bảo Long gọi lại báo giá", "Thu gom tận nơi, thanh toán ngay"];
const chevron = <ChevronRight size={20} className="text-muted" />;

export default function HomePage() {
  const navigate = useNavigate();
  const utilities = [
    { Icon: Phone, label: "Gọi hotline", onClick: callHotline },
    { Icon: MessageCircle, label: "Chat Zalo", onClick: () => chatZalo("Xin chào Bảo Long Scrap, tôi cần tư vấn") },
    { Icon: BriefcaseBusiness, label: "Tuyển dụng", onClick: () => navigate("/news", { state: { tab: "jobs" } }) },
    { Icon: Share2, label: "Chia sẻ", onClick: () => share() },
  ];

  return (
    <Page className="page">
      <Header title="Bảo Long Scrap" showBackIcon={false} />

      <Box className="section space-y-4">
        <Box className="flex items-center gap-3">
          <Avatar src={logo} size={48} />
          <Box className="min-w-0 flex-1">
            <Text.Title size="small">Báo giá trong 24 giờ</Text.Title>
            <Text size="small" className="text-muted">
              Thu mua phế liệu & tiêu hủy tài liệu tại An Giang
            </Text>
          </Box>
        </Box>
        <Box className="flex flex-wrap gap-2">
          {TRUST.map(t => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </Box>
        <Button fullWidth onClick={() => navigate("/request")}>
          Gửi yêu cầu báo giá
        </Button>
        {followBaoLong && (
          <Button fullWidth variant="secondary" onClick={followBaoLong}>
            Quan tâm Bảo Long trên Zalo
          </Button>
        )}
      </Box>

      <Box className="section grid grid-cols-4 gap-1">
        {utilities.map(({ Icon, label, onClick }) => (
          <button key={label} className="pressable flex flex-col items-center gap-2 rounded-xl py-2" onClick={onClick}>
            <span className="icon-tile icon-tile-lg">
              <Icon size={24} strokeWidth={1.75} />
            </span>
            <Text size="xSmall" className="text-center">
              {label}
            </Text>
          </button>
        ))}
      </Box>

      <Box className="section space-y-3">
        <Text.Header>Chúng tôi thu mua</Text.Header>
        <Box className="grid grid-cols-3 gap-2">
          {CATEGORIES.map(({ id, title, icon: Icon }) => (
            <button key={id} className="pressable tile" onClick={() => navigate("/materials", { state: { open: id } })}>
              <span className="icon-tile">
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <Text size="xSmall" className="text-center">
                {title}
              </Text>
            </button>
          ))}
          <button className="pressable tile" onClick={() => navigate("/materials")}>
            <span className="icon-tile">
              <LayoutGrid size={20} strokeWidth={1.75} />
            </span>
            <Text size="xSmall" className="text-center">
              Xem tất cả
            </Text>
          </button>
        </Box>
      </Box>

      <Box className="section space-y-3">
        <Text.Header>Thu gom trong 3 bước</Text.Header>
        {STEPS.map((s, i) => (
          <Box key={s} className="flex items-center gap-3">
            <span className="step">{i + 1}</span>
            <Text size="small">{s}</Text>
          </Box>
        ))}
      </Box>

      <Box className="section-list">
        <List>
          {[
            { Icon: Phone, title: HOTLINE_DISPLAY, sub: "Hotline / Zalo", onClick: callHotline },
            { Icon: MapPin, title: "Địa chỉ", sub: ADDRESS },
            { Icon: Mail, title: "Email", sub: EMAIL },
          ].map(({ Icon, title, sub, onClick }) => (
            <List.Item
              key={title}
              prefix={
                <span className="icon-tile">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
              }
              title={title}
              subTitle={sub}
              suffix={onClick && chevron}
              onClick={onClick}
            />
          ))}
        </List>
      </Box>
    </Page>
  );
}
