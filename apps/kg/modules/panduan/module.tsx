import { FC, ReactElement } from "react";
import { guideBreadCumbs } from "./constant";
import { BaseLayout, BreadCrumb } from "../../components/";
import { HeroSection } from "./hero/hero";
import { PalingSeringSection } from "./paling-sering/palingsering";
import { LayoutFooter } from "../../components/footer";
import { GuideSection } from "./guide/guide";

export const PanduanModule: FC = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={guideBreadCumbs} />
    <HeroSection/>
    <PalingSeringSection/>
    <GuideSection/>
    <LayoutFooter/>
    </BaseLayout>
  );
};
