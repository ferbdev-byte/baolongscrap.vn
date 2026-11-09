import { ChevronRight, FileLock2, Mail, MapPin, MessageCircle, Phone, Recycle, Share2 } from "lucide-react";
import { Avatar, Box, Button, Header, List, Page, Text, useNavigate } from "zmp-ui";

import { CATEGORIES } from "@/data/materials";
import { ADDRESS, EMAIL, HOTLINE_DISPLAY } from "@/lib/config";
import { callHotline, chatZalo, followBaoLong, share } from "@/lib/zalo";
import logo from "@/static/logo.png";

const STEPS = ["Gửi yêu cầu trên Mini App", "Bảo Long gọi lại báo giá", "Thu gom tận nơi, thanh toán ngay"];
const chevron = <ChevronRight size={20} className="text-muted" />;

export default function HomePage() {
  const navigate = useNavigate();
  const actions = [
    { Icon: Recycle, label: "Bán phế liệu", onClick: () => navigate("/request") },
    { Icon: FileLock2, label: "Tiêu hủy tài liệu", onClick: () => navigate("/request", { state: { material: "Tài liệu mật" } }) },
    { Icon: Phone, label: "Gọi hotline", onClick: callHotline },
    { Icon: MessageCircle, label: "Chat Zalo", onClick: () => chatZalo("Xin chào Bảo Long Scrap, tôi cần tư vấn") },
  ];

  return (
    <Page className="page">
      <Header title="Bảo Long Scrap" showBackIcon={false} />

      <Box className="section flex items-center gap-3">
        <Avatar src={logo} size={56} />
        <Box className="min-w-0 flex-1">
          <Text.Title size="small">Bảo Long Scrap</Text.Title>
          <Text size="small" className="text-muted">
            Thu mua phế liệu & tiêu hủy tài liệu · An Giang
          </Text>
        </Box>
        {followBaoLong && (
          <Button size="small" onClick={followBaoLong}>
            Quan tâm
          </Button>
        )}
      </Box>

      <Box className="section grid grid-cols-4 gap-1">
        {actions.map(({ Icon, label, onClick }) => (
          <button key={label} className="pressable flex flex-col items-center gap-2 rounded-xl py-2" onClick={onClick}>
            <span className="icon-tile icon-tile-lg">
              <Icon size={24} strokeWidth={1.75} />
            </span>
            <Text size="xSmall" className="text-center leading-tight">
              {label}
            </Text>
          </button>
        ))}
      </Box>

      <Box className="section-list">
        <Text.Header className="list-title">Chúng tôi thu mua</Text.Header>
        <List>
          {CATEGORIES.map(({ id, title, icon: Icon, items }) => (
            <List.Item
              key={id}
              prefix={
                <span className="icon-tile">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
              }
              title={title}
              subTitle={items.map(i => i.name).join(", ")}
              suffix={chevron}
              onClick={() => navigate("/materials", { state: { open: id } })}
            />
          ))}
        </List>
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
          <List.Item prefix={<Phone size={20} className="text-primary" />} title={HOTLINE_DISPLAY} subTitle="Hotline / Zalo" suffix={chevron} onClick={callHotline} />
          <List.Item prefix={<MapPin size={20} className="text-primary" />} title="Địa chỉ" subTitle={ADDRESS} />
          <List.Item prefix={<Mail size={20} className="text-primary" />} title="Email" subTitle={EMAIL} />
          <List.Item prefix={<Share2 size={20} className="text-primary" />} title="Chia sẻ Mini App" suffix={chevron} onClick={() => share()} />
        </List>
      </Box>
    </Page>
  );
}
