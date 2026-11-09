import { Box, Button, Text, useParams } from "zmp-ui";

import HeroPage from "@/components/hero-page";

import { JOBS } from "@/data/jobs";
import { EMAIL } from "@/lib/config";
import { callHotline, chatZalo } from "@/lib/zalo";

export default function JobPage() {
  const job = JOBS.find(j => String(j.id) === useParams().id);

  return (
    <HeroPage title="Tuyển dụng" back>
      {!job ? (
        <Text className="text-muted p-4 text-center">Vị trí không còn tuyển.</Text>
      ) : (
        <>
          <Box className="section space-y-2">
            <Text.Title>{job.title}</Text.Title>
            <Text size="small" className="text-muted">
              {job.department} · {job.location} · {job.type}
            </Text>
            <Text size="small" className="whitespace-pre-line pt-2">
              {job.description}
            </Text>
          </Box>
          <Box className="space-y-3 px-1">
            <Button fullWidth onClick={() => chatZalo(`Tôi muốn ứng tuyển vị trí: ${job.title}`)}>
              Ứng tuyển qua Zalo
            </Button>
            <Button fullWidth variant="secondary" onClick={callHotline}>
              Gọi hỏi thêm
            </Button>
            <Text size="xSmall" className="text-muted text-center">
              Hoặc gửi CV về {EMAIL}
            </Text>
          </Box>
        </>
      )}
    </HeroPage>
  );
}
