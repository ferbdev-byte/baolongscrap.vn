import { useState } from "react";
import { Send } from "lucide-react";
import { openWebview } from "zmp-sdk";
import { Header, Page, useLocation, useSnackbar } from "zmp-ui";

import Actions from "@/components/actions";
import { sendContact } from "@/lib/api";
import { SERVICES, SITE_URL } from "@/lib/config";
import { ContactForm, validateContact } from "@/lib/validate";

const EMPTY: ContactForm = { name: "", email: "", phone: "", service: "", message: "" };

export default function ContactPage() {
  const { state } = useLocation(); // prefilled from Home services / Careers "Ứng tuyển"
  const [form, setForm] = useState<ContactForm>({ ...EMPTY, ...(state as Partial<ContactForm> | null) });
  const [sending, setSending] = useState(false);
  const { openSnackbar } = useSnackbar();
  const set = (k: keyof ContactForm) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const error = validateContact(form);
    if (error) return openSnackbar({ text: error, type: "error" });
    setSending(true);
    try {
      const message = await sendContact(form);
      openSnackbar({ text: message || "Đã gửi! Chúng tôi sẽ phản hồi trong 24 giờ.", type: "success" });
      setForm(EMPTY);
    } catch (err) {
      openSnackbar({ text: (err as Error).message, type: "error", duration: 5000 });
    } finally {
      setSending(false);
    }
  }

  return (
    <Page className="page space-y-5">
      <Header title="Liên hệ & báo giá" showBackIcon={false} />
      <div className="pt-12">
        <span className="eyebrow">Tư vấn miễn phí</span>
        <p className="mt-3 text-sm text-muted-foreground">Để lại thông tin, Bảo Long Scrap sẽ gọi lại báo giá trong 24 giờ.</p>
      </div>

      <form onSubmit={submit} className="glass space-y-3 p-4" noValidate>
        <input className="field" placeholder="Họ tên *" aria-label="Họ tên" value={form.name} onChange={set("name")} autoComplete="name" />
        <input className="field" placeholder="Email *" aria-label="Email" type="email" value={form.email} onChange={set("email")} autoComplete="email" />
        <input className="field" placeholder="Số điện thoại" aria-label="Số điện thoại" type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />
        <select className="field" value={form.service} onChange={set("service")} aria-label="Dịch vụ">
          <option value="">Chọn dịch vụ</option>
          {SERVICES.map(s => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <textarea
          className="field"
          rows={5}
          aria-label="Nội dung"
          placeholder="Nội dung (loại phế liệu, khối lượng, địa chỉ...) *"
          value={form.message}
          onChange={set("message")}
        />
        <button type="submit" className="btn btn-primary w-full" disabled={sending}>
          <Send size={18} /> {sending ? "Đang gửi..." : "Gửi yêu cầu"}
        </button>
        <p className="text-center text-xs text-muted-foreground">
          Bằng việc gửi, bạn đồng ý với{" "}
          <button type="button" className="text-primary underline" onClick={() => openWebview({ url: `${SITE_URL}/chinh-sach-bao-mat` })}>
            điều khoản & chính sách bảo mật
          </button>
        </p>
      </form>

      <Actions />
    </Page>
  );
}
