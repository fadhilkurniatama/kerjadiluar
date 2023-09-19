import { FC, ReactElement } from "react";
import { BaseLayout } from '../../../../components';
import { BreadCrumb } from '../../../../components/bread-crumb/index';
import { rescheduleBreadCumbs } from "./constant";
import { RescheduleContent } from "./section/content";

export const RescheduleModule: FC = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={rescheduleBreadCumbs} />
      <RescheduleContent />
    </BaseLayout>
  );
};
