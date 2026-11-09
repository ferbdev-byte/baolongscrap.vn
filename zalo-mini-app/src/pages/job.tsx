import { Box, Button, Header, Page, Text, useParams } from "zmp-ui";

import { JOBS } from "@/data/jobs";
import { EMAIL } from "@/lib/config";
import { callHotline, chatZalo } from "@/lib/zalo";

export default function JobPage() {
  const job = JOBS.find(j => String(j.id) === useParams().id);

  return (
    <Page className="page">
      <Header title="Tuyển dụng" />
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
    </Page>
  );
}
