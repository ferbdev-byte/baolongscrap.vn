import { Box, Header, Icon, List, Page, Text, useLocation, useNavigate } from "zmp-ui";

import { CATEGORIES } from "@/data/materials";

export default function MaterialsPage() {
  const navigate = useNavigate();
  const open = (useLocation().state as { open?: string } | null)?.open; // category tapped on Home

  return (
    <Page className="page">
      <Header title="Thu mua & tiêu hủy" showBackIcon={false} />
      <Text size="small" className="text-muted px-1 pb-3">
        Chọn loại để gửi yêu cầu. Giá thay đổi theo thị trường, Bảo Long sẽ gọi lại báo giá.
      </Text>
      {CATEGORIES.map(c => (
        <Box key={c.id} className={`section-list ${open === c.id ? "highlight" : ""}`}>
          <Text.Header className="list-title">
            {c.icon} {c.title}
          </Text.Header>
          <List>
            {c.items.map(m => (
              <List.Item
                key={m.name}
                title={m.name}
                suffix={<Icon icon="zi-chevron-right" />}
                onClick={() => navigate("/request", { state: { material: m.name } })}
              />
            ))}
          </List>
        </Box>
      ))}
    </Page>
  );
}
