import { NextPage } from 'next';
import { ReactElement } from 'react';
import { MyStudyModule } from '../../modules/mystudy/mystudy-module/module';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../components';

const MyStudyPage: NextPage = (): ReactElement => {
  const studyBreadcrumb = [
    {
      name: 'Dashboard',
      link: '/dashboard',
    },
    {
      name: 'Studi-ku',
      link: '/studi-ku',
    },
  ];

  return (
    <BaseLayout title="Studi-ku">
      <BreadCrumb items={studyBreadcrumb} bgColor="bg-white" />
      <MyStudyModule />
    </BaseLayout>
  );
};

export default MyStudyPage;
