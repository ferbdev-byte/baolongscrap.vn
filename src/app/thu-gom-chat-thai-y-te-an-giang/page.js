import LocalServicePage, { localMetadata } from '@/src/components/LocalPage/LocalServicePage';
import { getLocalPage } from '@/src/data/localPages';

const page = getLocalPage('thu-gom-chat-thai-y-te-an-giang');

export const metadata = localMetadata(page);
export const revalidate = 300; // related posts come from tracking: a change reaches the page within 5 minutes

export default function Page() {
  return <LocalServicePage page={page} />;
}
