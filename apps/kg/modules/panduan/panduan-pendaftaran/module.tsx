import { BaseLayout, BreadCrumb } from '../../../components';
import { ReactElement } from 'react';
import { HeroSection } from './hero/hero';
import { guideRegistrationBreadCumbs } from './constant';
import { ContentSection } from './content/content';
import { AnotherGuideBook } from './buku-panduan-lainnya/panduan-lain';
import { LayoutFooter } from '../../../components/footer';
import { ContentDetailPanduan } from './content';

export const PanduanPendaftaranModule = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={guideRegistrationBreadCumbs} />
      {/* <HeroSection /> */}
      <ContentDetailPanduan />
      <AnotherGuideBook />
      <LayoutFooter />
    </BaseLayout>
  );
};
