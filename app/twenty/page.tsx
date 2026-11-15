import { WorkPage } from '../components/work-page';
import { buildWorkMetadata, workPages } from '../work-pages';

const data = workPages.twenty;

export const metadata = buildWorkMetadata(data);

export default function TwentyPage() {
  return <WorkPage data={data} />;
}
