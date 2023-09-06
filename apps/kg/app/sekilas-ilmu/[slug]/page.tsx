"use client"

import FooterCredit from "apps/kg/components/footer/footer-credit/footer-credit";
import { BaseLayout } from "../../../components/layouts/base";
import { DetailSekilasIlmuModule } from "../../../modules/sekilas-ilmu/detail/module";
import { NextPage } from "next";
import { ReactElement } from "react";
import { TDetailArticleSlug } from "apps/kg/types/articlesDetail";
import { useRouter } from "next/navigation";

interface SekilasIlmuDetailsProps {
  params: {
    slug: string;
  };
}

const SekilasIlmuDetails: NextPage<TDetailArticleSlug> = ({ params }: any): ReactElement => {
  const router = useRouter();
  const { slug } = params;

  return (
    <BaseLayout>
    
      <DetailSekilasIlmuModule slug={slug}/>
      <FooterCredit />
    </BaseLayout>
  );
};

export default SekilasIlmuDetails;