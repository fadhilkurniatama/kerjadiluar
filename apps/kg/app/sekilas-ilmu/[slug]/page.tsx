'use client';

import FooterCredit from '../../../components/footer/footer-credit/footer-credit';
import { BaseLayout } from '../../../components/layouts/base';
import { DetailSekilasIlmuModule } from '../../../modules/sekilas-ilmu/detail/module';
import { ReactElement } from 'react';

const SekilasIlmuDetails = ({
  params,
}: {
  params: { slug: string };
}): ReactElement => {
  const { slug } = params;

  return (
    <BaseLayout>
      <DetailSekilasIlmuModule slug={slug} />
      <FooterCredit />
    </BaseLayout>
  );
};

export default SekilasIlmuDetails;
