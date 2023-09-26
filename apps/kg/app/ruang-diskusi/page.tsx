import { BaseLayout } from '../../components/layouts/base';
import { RuangDiskusiModule } from '../../modules/ruang-diskusi/module';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { discussionRoomBreadCumbs } from '../../utils/constantAdministrations';

const RuangDiskusiPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout title="Ruang Diskusi">
      <BreadCrumb bgColor="bg-neutral-50" items={discussionRoomBreadCumbs} />
      <RuangDiskusiModule />
    </BaseLayout>
  );
};

export default RuangDiskusiPage;
