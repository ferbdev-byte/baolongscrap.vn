import { Cog, Factory, FileLock2, LucideIcon, Package, Recycle } from "lucide-react";

// What Bảo Long buys or destroys. `service` must be one of the website contact form's services.
export type Material = { name: string; service: string };
export type Category = { id: string; title: string; icon: LucideIcon; items: Material[] };

const buy = (name: string): Material => ({ name, service: "Thu mua phế liệu" });

export const CATEGORIES: Category[] = [
  {
    id: "kim-loai",
    title: "Kim loại",
    icon: Cog,
    items: ["Sắt thép", "Đồng", "Nhôm", "Inox", "Chì", "Kim loại khác"].map(buy),
  },
  { id: "giay", title: "Giấy & carton", icon: Package, items: ["Giấy vụn", "Thùng carton"].map(buy) },
  { id: "nhua-vai", title: "Nhựa & vải", icon: Recycle, items: ["Nhựa", "Vải vụn"].map(buy) },
  {
    id: "thanh-ly",
    title: "Tài sản thanh lý",
    icon: Factory,
    items: ["Máy móc cũ", "Xác nhà xưởng", "Tàu bè"].map(name => ({ name, service: "Thu mua tài sản thanh lý" })),
  },
  {
    id: "tieu-huy",
    title: "Tiêu hủy",
    icon: FileLock2,
    items: [
      { name: "Tài liệu văn phòng", service: "Tiêu hủy tài liệu văn phòng" },
      { name: "Tài liệu mật", service: "Tiêu hủy tài liệu mật" },
      { name: "Thuốc hết hạn", service: "Tiêu hủy thuốc hết hạn" },
      { name: "Vật tư y tế", service: "Tiêu hủy vật tư y tế" },
    ],
  },
];

export const MATERIALS = CATEGORIES.reduce<Material[]>((all, c) => all.concat(c.items), []);

export const WEIGHTS = ["Dưới 100 kg", "100 – 500 kg", "500 kg – 1 tấn", "Trên 1 tấn", "Chưa rõ"];
