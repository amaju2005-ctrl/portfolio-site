import { WorkPage } from '../components/work-page';
import { buildWorkMetadata, workPages } from '../work-pages';

const data = workPages.homeplate;

export const metadata = buildWorkMetadata(data);

export default function HomePlatePage() {
  return <WorkPage data={data} />;
}
