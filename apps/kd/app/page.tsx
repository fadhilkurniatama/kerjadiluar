import { BaseLayout } from '../components/layouts/base/section';
import LandingPage from './landing-page/page';

export default async function Index() {
  return (
    <BaseLayout title="Home">
      <section className="h-full flex-col flex bg-[#F6F7EA] w-full">
        <LandingPage />
      </section>
    </BaseLayout>
  );
}
