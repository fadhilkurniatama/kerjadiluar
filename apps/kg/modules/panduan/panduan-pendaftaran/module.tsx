import { BaseLayout, BreadCrumb } from "apps/kg/components";
import { ReactElement } from "react";
import { HeroSection } from "./hero/hero";
import { guideRegistrationBreadCumbs } from "./constant";
import { ContentSection } from "./content/content";
import { AnotherGuideBook } from "./buku-panduan-lainnya/panduan-lain";
import { LayoutFooter } from "../../../components/footer";


export const PanduanPendaftaranModule = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={guideRegistrationBreadCumbs} />
      <HeroSection />
      <ContentSection/>
      <AnotherGuideBook/>
      <LayoutFooter/>
    </BaseLayout>
  );
};
