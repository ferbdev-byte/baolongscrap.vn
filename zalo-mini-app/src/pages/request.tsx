import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { Box, Button, Header, Input, Page, Select, Sheet, Text, useLocation, useSnackbar } from "zmp-ui";

import { CATEGORIES, MATERIALS, WEIGHTS } from "@/data/materials";
import { sendContact } from "@/lib/api";
import { RequestErrors, RequestForm, toMessage, validateRequest } from "@/lib/validate";
import { callHotline, followBaoLong, openPolicy, zaloName } from "@/lib/zalo";

const EMPTY: RequestForm = { material: "", weight: "", address: "", note: "", name: "", phone: "" };

export default function RequestPage() {
  const preset = (useLocation().state as { material?: string } | null)?.material; // from Home / Thu mua
  const [form, setForm] = useState<RequestForm>({ ...EMPTY, material: preset ?? "" });
  const [errors, setErrors] = useState<RequestErrors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const { openSnackbar } = useSnackbar();

  const set = (k: keyof RequestForm) => (v: string) => setForm(f => ({ ...f, [k]: v }));
  const field = (k: keyof RequestForm) => ({
    value: form[k],
    status: errors[k] ? ("error" as const) : undefined,
    errorText: errors[k],
  });

  async function submit() {
    const e = validateRequest(form);
    setErrors(e);
    const count = Object.keys(e).length;
    if (count) {
      // Summary for multi-error submits; each field also shows its own error inline
      openSnackbar({ text: `Còn ${count} mục cần điền, vui lòng kiểm tra các ô báo đỏ`, type: "error" });
      document.querySelector(".zaui-page .section")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setSending(true);
    try {
      const service = MATERIALS.find(m => m.name === form.material)?.service ?? "Dịch vụ khác";
      await sendContact({ name: form.name.trim(), phone: form.phone.trim(), service, message: toMessage(form) });
      setForm({ ...EMPTY, name: form.name, phone: form.phone }); // keep contact details for the next request
      setDone(true);
    } catch (err) {
      openSnackbar({ text: (err as Error).message, type: "error", duration: 5000 });
    } finally {
      setSending(false);
    }
  }

  async function fillName() {
    const name = await zaloName();
    if (name) set("name")(name);
  }

  return (
    <Page className="page">
      <Header title="Yêu cầu báo giá" showBackIcon={false} />

      <Box className="section space-y-4">
        <Select label="Loại phế liệu / dịch vụ" placeholder="Chọn loại" closeOnSelect {...field("material")} onChange={v => set("material")(String(v))}>
          {CATEGORIES.map(c => (
            <Select.OtpGroup key={c.id} label={c.title}>
              {c.items.map(m => (
                <Select.Option key={m.name} value={m.name} title={m.name} />
              ))}
            </Select.OtpGroup>
          ))}
        </Select>
        <Select label="Khối lượng ước tính (không bắt buộc)" placeholder="Chọn khoảng" closeOnSelect value={form.weight} onChange={v => set("weight")(String(v))}>
          {WEIGHTS.map(w => (
            <Select.Option key={w} value={w} title={w} />
          ))}
        </Select>
        <Input label="Địa chỉ thu gom" placeholder="Số nhà, đường, phường/xã" {...field("address")} onChange={e => set("address")(e.target.value)} />
        <Input.TextArea label="Ghi chú (không bắt buộc)" placeholder="Tình trạng hàng, thời gian thuận tiện..." value={form.note} onChange={e => set("note")(e.target.value)} />
      </Box>

      <Box className="section space-y-4">
        <Input
          label="Họ tên"
          placeholder="Tên người liên hệ"
          {...field("name")}
          onChange={e => set("name")(e.target.value)}
          suffix={
            <button type="button" className="pressable min-h-[44px] whitespace-nowrap px-2 text-sm font-medium text-primary" onClick={fillName}>
              Dùng tên Zalo
            </button>
          }
        />
        <Input label="Số điện thoại" type="text" inputMode="tel" placeholder="Để Bảo Long gọi báo giá" {...field("phone")} onChange={e => set("phone")(e.target.value)} />
      </Box>

      {/* Pinned above the tab bar so the submit button is always reachable */}
      <Box className="sticky-cta">
        <Button fullWidth loading={sending} onClick={submit}>
          Gửi yêu cầu báo giá
        </Button>
        <Text size="xxSmall" className="text-muted mt-2 text-center">
          Bằng việc gửi, bạn đồng ý với{" "}
          <button type="button" className="text-primary underline" onClick={openPolicy}>
            điều khoản & chính sách bảo mật
          </button>
        </Text>
      </Box>

      <Sheet visible={done} onClose={() => setDone(false)} autoHeight mask handler swipeToClose>
        <Box className="space-y-4 p-6 text-center">
          <CircleCheck size={56} strokeWidth={1.75} className="text-primary mx-auto" />
          <Text.Title>Đã gửi yêu cầu</Text.Title>
          <Text className="text-muted">Bảo Long sẽ gọi lại báo giá trong 24 giờ.</Text>
          {followBaoLong && (
            <Button fullWidth onClick={followBaoLong}>
              Quan tâm OA để nhận phản hồi
            </Button>
          )}
          <Button fullWidth variant="secondary" onClick={callHotline}>
            Gọi ngay để được báo giá sớm
          </Button>
        </Box>
      </Sheet>
    </Page>
  );
}
