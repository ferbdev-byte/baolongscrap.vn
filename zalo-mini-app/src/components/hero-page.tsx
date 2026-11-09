import { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { Box, Page, Text, useNavigate } from "zmp-ui";

import logo from "@/static/logo.png";

// Shared screen frame: green brand band with a white card floating over its lower edge.
// `card` replaces the default title card (Home puts its shortcut grid there).
export default function HeroPage({ title, back, card, children }: { title?: string; back?: boolean; card?: ReactNode; children: ReactNode }) {
  const navigate = useNavigate();
  return (
    <Page className="hero-page">
      <Box className="hero-band">
        <Box className="hero-bar">
          {back && (
            <button className="hero-back pressable" aria-label="Quay lại" onClick={() => navigate(-1)}>
              <ChevronLeft size={26} />
            </button>
          )}
          <span className="hero-pill">
            <img src={logo} alt="" className="h-6 w-6 rounded-full" />
            Bảo Long Scrap
          </span>
        </Box>
      </Box>
      <Box className="hero-card">
        {card ?? (
          <Text.Title size="xLarge" className="hero-title">
            {title}
          </Text.Title>
        )}
      </Box>
      <Box className="hero-body">{children}</Box>
    </Page>
  );
}
