import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../components';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';
import { Metadata, NextPage } from 'next';
import PustakaLibraryModule from '../../modules/pustaka-library/module';
import { pustakaLibraryBreadCumbs } from '../../modules/pustaka-library/constant';

export const metadata: Metadata = {
  title: 'Pustaka Library',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const PustakaLibraryPage: NextPage = () => {
  return (
    <>
      <BaseLayout>
        <div className="w-full bg-neutral-50">
          <BreadCrumb items={pustakaLibraryBreadCumbs} bgColor="bg-gray-50" />
          <div className="max-w-[1440px] mx-auto mb-10 mt-10 sm:mt-0">
            <PustakaLibraryModule />
          </div>
        </div>
        <FooterCredit />
      </BaseLayout>
    </>
  );
};

export default PustakaLibraryPage;
