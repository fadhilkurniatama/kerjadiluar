import FooterCredit from '../../../components/footer/footer-credit/footer-credit';
import { BaseLayout } from '../../../components/layouts/base';
import { DetailSekilasIlmuModule } from '../../../modules/sekilas-ilmu/detail/module';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { TDetailArticleSlug } from '../../../types/articlesDetail';

interface SekilasIlmuDetailsProps {
  params: {
    slug: string;
  };
}

const SekilasIlmuDetails: NextPage<any> = ({ params }: any): ReactElement => {
  const { slug } = params;

  return (
    <BaseLayout>
      <DetailSekilasIlmuModule slug={slug} />
      <FooterCredit />
    </BaseLayout>
  );
};

export default SekilasIlmuDetails;
