import { ArrowRight, CheckCircle2, FileLock2, Mail, MapPin, Recycle } from "lucide-react";
import { Page, useNavigate } from "zmp-ui";

import Actions from "@/components/actions";
import { ADDRESS, EMAIL, SITE_URL } from "@/lib/config";
import logo from "@/static/logo.png";

const FEATURES = ["Giá cao nhất", "Thu gom miễn phí", "Thanh toán nhanh", "Bảo mật 100%"];

const SERVICES = [
  {
    Icon: Recycle,
    title: "Thu mua phế liệu",
    text: "Sắt thép, nhôm, đồng, inox, giấy, nhựa, tài sản thanh lý. Thu gom tận nơi, cân đo minh bạch, thanh toán ngay.",
    service: "Thu mua phế liệu",
  },
  {
    Icon: FileLock2,
    title: "Tiêu hủy tài liệu",
    text: "Tiêu hủy tài liệu văn phòng, tài liệu mật, thuốc và vật tư y tế đúng quy trình, có biên bản xác nhận.",
    service: "Tiêu hủy tài liệu mật",
  },
];

const STATS = [
  ["500+", "Tấn phế liệu/năm"],
  ["15+", "Năm kinh nghiệm"],
  ["1000+", "Khách hàng"],
  ["100%", "An toàn môi trường"],
];

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <Page className="page space-y-6">
      <header className="flex items-center gap-3 pt-[var(--zaui-safe-area-inset-top,0px)]">
        <img src={logo} alt="Bảo Long Scrap" className="h-10 w-10 rounded-xl" />
        <span className="font-bold">Bảo Long Scrap</span>
      </header>

      <section
        className="glass relative overflow-hidden p-5"
        style={{
          backgroundImage: `linear-gradient(180deg, hsl(152 58% 4% / 0.55), hsl(152 58% 4% / 0.95)), url(${SITE_URL}/hero-image.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className="eyebrow">
          <span className="h-2 w-2 rounded-full bg-primary" /> Uy tín #1 tại An Giang
        </span>
        <h1 className="mt-4 text-[28px] font-extrabold leading-tight tracking-tight">
          Thu Mua Phế Liệu &<span className="text-gradient block">Tiêu Hủy Tài Liệu Giá Cao</span>
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Dịch vụ thu gom tận nơi, thanh toán nhanh chóng, minh bạch. Cam kết xanh - sạch - uy tín.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {FEATURES.map(f => (
            <li key={f} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs">
              <CheckCircle2 size={14} className="text-primary" /> {f}
            </li>
          ))}
        </ul>
      </section>

      <Actions />

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Dịch vụ</h2>
        {SERVICES.map(({ Icon, title, text, service }) => (
          <button key={title} className="glass block w-full p-4 text-left" onClick={() => navigate("/contact", { state: { service } })}>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Icon size={22} strokeWidth={1.75} />
              </span>
              <span className="font-semibold">{title}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Nhận báo giá <ArrowRight size={16} />
            </span>
          </button>
        ))}
      </section>

      <section className="grid grid-cols-2 gap-3">
        {STATS.map(([n, l]) => (
          <div key={l} className="glass p-4 text-center">
            <div className="text-gradient text-2xl font-extrabold">{n}</div>
            <div className="text-xs text-muted-foreground">{l}</div>
          </div>
        ))}
      </section>

      <section className="glass space-y-2 p-4 text-sm text-muted-foreground">
        <p className="flex gap-2">
          <MapPin size={16} className="shrink-0 text-primary" /> {ADDRESS}
        </p>
        <p className="flex gap-2">
          <Mail size={16} className="shrink-0 text-primary" /> {EMAIL}
        </p>
      </section>
    </Page>
  );
}
