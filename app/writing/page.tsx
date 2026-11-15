import { WorkPage } from '../components/work-page';
import { buildWorkMetadata, workPages } from '../work-pages';

const data = workPages.writing;

export const metadata = buildWorkMetadata(data);

export default function WritingPage() {
  return <WorkPage data={data} />;
}
