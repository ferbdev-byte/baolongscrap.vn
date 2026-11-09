import { Avatar, Box, Button, Header, Icon, List, Page, Text, useNavigate } from "zmp-ui";

import { CATEGORIES } from "@/data/materials";
import { ADDRESS, EMAIL, HOTLINE_DISPLAY } from "@/lib/config";
import { callHotline, chatZalo, followBaoLong, share } from "@/lib/zalo";
import logo from "@/static/logo.png";

const STEPS = ["Gửi yêu cầu trên Mini App", "Bảo Long gọi lại báo giá", "Thu gom tận nơi, thanh toán ngay"];

export default function HomePage() {
  const navigate = useNavigate();
  const actions: { icon: "zi-plus-circle" | "zi-file" | "zi-call" | "zi-chat"; label: string; onClick: () => void }[] = [
    { icon: "zi-plus-circle", label: "Bán phế liệu", onClick: () => navigate("/request") },
    { icon: "zi-file", label: "Tiêu hủy tài liệu", onClick: () => navigate("/request", { state: { material: "Tài liệu mật" } }) },
    { icon: "zi-call", label: "Gọi hotline", onClick: callHotline },
    { icon: "zi-chat", label: "Chat Zalo", onClick: () => chatZalo("Xin chào Bảo Long Scrap, tôi cần tư vấn") },
  ];

  return (
    <Page className="page">
      <Header title="Bảo Long Scrap" showBackIcon={false} />

      <Box className="section flex items-center gap-3">
        <Avatar src={logo} size={56} />
        <Box className="min-w-0 flex-1">
          <Text.Title size="small">Bảo Long Scrap</Text.Title>
          <Text size="small" className="text-muted">Thu mua phế liệu & tiêu hủy tài liệu · An Giang</Text>
        </Box>
        {followBaoLong && (
          <Button size="small" onClick={followBaoLong}>
            Quan tâm
          </Button>
        )}
      </Box>

      <Box className="section grid grid-cols-4 gap-2">
        {actions.map(a => (
          <button key={a.label} className="flex flex-col items-center gap-2" onClick={a.onClick}>
            <span className="action-icon">
              <Icon icon={a.icon} />
            </span>
            <Text size="xxSmall" className="text-center">
              {a.label}
            </Text>
          </button>
        ))}
      </Box>

      <Box className="section-list">
        <Text.Header className="list-title">Chúng tôi thu mua</Text.Header>
        <List>
          {CATEGORIES.map(c => (
            <List.Item
              key={c.id}
              prefix={<span className="text-2xl">{c.icon}</span>}
              title={c.title}
              subTitle={c.items.map(i => i.name).join(", ")}
              suffix={<Icon icon="zi-chevron-right" />}
              onClick={() => navigate("/materials", { state: { open: c.id } })}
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
          <List.Item prefix={<Icon icon="zi-call" />} title={HOTLINE_DISPLAY} subTitle="Hotline / Zalo" onClick={callHotline} />
          <List.Item prefix={<Icon icon="zi-location" />} title="Địa chỉ" subTitle={ADDRESS} />
          <List.Item prefix={<Icon icon="zi-at" />} title="Email" subTitle={EMAIL} />
          <List.Item prefix={<Icon icon="zi-share" />} title="Chia sẻ Mini App" onClick={() => share()} suffix={<Icon icon="zi-chevron-right" />} />
        </List>
      </Box>
    </Page>
  );
}
