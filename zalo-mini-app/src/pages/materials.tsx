import { useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { Box, List, Text, useLocation, useNavigate } from "zmp-ui";

import HeroPage from "@/components/hero-page";
import OACard from "@/components/oa-card";

import { CATEGORIES } from "@/data/materials";

export default function MaterialsPage() {
  const navigate = useNavigate();
  const open = (useLocation().state as { open?: string } | null)?.open; // category tapped on Home

  useEffect(() => {
    if (open) document.getElementById(`cat-${open}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [open]);

  return (
    <HeroPage title="Thu mua">
      <OACard />
      <Text size="small" className="text-muted px-1 pb-3">
        Chọn loại để gửi yêu cầu. Giá thay đổi theo thị trường, Bảo Long sẽ gọi lại báo giá.
      </Text>
      {CATEGORIES.map(({ id, title, icon: Icon, items }) => (
        <Box key={id} id={`cat-${id}`} className={`section-list ${open === id ? "highlight" : ""}`}>
          <Box className="list-title flex items-center gap-2">
            <Icon size={18} strokeWidth={1.75} className="text-primary" />
            <Text.Header>{title}</Text.Header>
          </Box>
          <List>
            {items.map(m => (
              <List.Item
                key={m.name}
                title={m.name}
                suffix={<ChevronRight size={20} className="text-muted" />}
                onClick={() => navigate("/request", { state: { material: m.name } })}
              />
            ))}
          </List>
        </Box>
      ))}
    </HeroPage>
  );
}
