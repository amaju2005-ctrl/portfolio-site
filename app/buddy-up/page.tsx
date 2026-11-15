import { WorkPage } from '../components/work-page';
import { buildWorkMetadata, workPages } from '../work-pages';

const data = workPages.buddyUp;

export const metadata = buildWorkMetadata(data);

export default function BuddyUpPage() {
  return <WorkPage data={data} />;
}
