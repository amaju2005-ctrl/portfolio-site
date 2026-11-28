import { WorkPage } from '../components/work-page';
import { buildWorkMetadata, workPages } from '../work-pages';

const data = workPages.pal;

export const metadata = buildWorkMetadata(data);

export default function PalPage() {
  return <WorkPage data={data} />;
}
