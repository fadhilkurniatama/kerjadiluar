import { ReactElement } from "react";
import { NextPage } from "next";
import { BaseLayout } from "../../components/layouts/base/section";
import { AnalyticModule } from "../../modules/analitik/module";

const AnalyticPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout title="Analitik">
      <AnalyticModule />
    </BaseLayout>
  );
};

export default AnalyticPage;
