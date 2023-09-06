<<<<<<< HEAD
"use client"

import FooterCredit from "apps/kg/components/footer/footer-credit/footer-credit";
import { BaseLayout } from "../../../components/layouts/base";
import { DetailSekilasIlmuModule } from "../../../modules/sekilas-ilmu/detail/module";
import { NextPage } from "next";
import { ReactElement } from "react";
import { TDetailArticleSlug } from "apps/kg/types/articlesDetail";
import { useRouter } from "next/navigation";
=======
import FooterCredit from '../../../components/footer/footer-credit/footer-credit';
import { BaseLayout } from '../../../components/layouts/base';
import { DetailSekilasIlmuModule } from '../../../modules/sekilas-ilmu/detail/module';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { TDetailArticleSlug } from '../../../types/articlesDetail';
>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b

interface SekilasIlmuDetailsProps {
  params: {
    slug: string;
  };
}

<<<<<<< HEAD
const SekilasIlmuDetails: NextPage<TDetailArticleSlug> = ({ params }: any): ReactElement => {
  const router = useRouter();
=======
const SekilasIlmuDetails: NextPage<any> = ({ params }: any): ReactElement => {
>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b
  const { slug } = params;

  return (
    <BaseLayout>
<<<<<<< HEAD
    
      <DetailSekilasIlmuModule slug={slug}/>
=======
      <DetailSekilasIlmuModule slug={slug} />
>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b
      <FooterCredit />
    </BaseLayout>
  );
};

export default SekilasIlmuDetails;
