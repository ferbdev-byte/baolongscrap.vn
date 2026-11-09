import { useState } from "react";
import { Briefcase, ChevronDown, MapPin } from "lucide-react";
import { Header, Page, useNavigate } from "zmp-ui";

import Actions from "@/components/actions";
import { JOBS } from "@/data/jobs";
import { EMAIL } from "@/lib/config";

export default function CareersPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Page className="page space-y-4">
      <Header title="Tuyển dụng" showBackIcon={false} />
      <div className="pt-12">
        <span className="eyebrow">Gia nhập Bảo Long</span>
        <p className="mt-3 text-sm text-muted-foreground">
          Môi trường xanh, tôn trọng và nhiều cơ hội thăng tiến. Gửi CV qua email {EMAIL} hoặc bấm Ứng tuyển để để lại thông tin.
        </p>
      </div>
      {JOBS.map(job => (
        <div key={job.id} className="glass p-4">
          <button
            className="flex w-full items-start justify-between gap-3 text-left"
            aria-expanded={open === job.id}
            onClick={() => setOpen(open === job.id ? null : job.id)}
          >
            <div>
              <h2 className="font-semibold">{job.title}</h2>
              <div className="mt-1 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Briefcase size={14} /> {job.department} · {job.type}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={14} /> {job.location}
                </span>
              </div>
            </div>
            <ChevronDown size={20} className={`shrink-0 text-primary transition-transform ${open === job.id ? "rotate-180" : ""}`} />
          </button>
          {open === job.id && <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">{job.description}</p>}
          <button
            className="btn btn-primary mt-3 w-full"
            onClick={() =>
              navigate("/contact", {
                state: { service: "Dịch vụ khác", message: `Ứng tuyển vị trí: ${job.title}\nKinh nghiệm / giới thiệu bản thân: ` },
              })
            }
          >
            Ứng tuyển
          </button>
        </div>
      ))}
      <Actions />
    </Page>
  );
}
