'use client';
import BaseLayout from '../../../../modules/base/BaseLayout';
import Breadcrumb from '../../../../components/breadcrumb/Breadcrumb';
import { FC, ReactElement } from 'react';

const EditArticle: FC = (): ReactElement => {
  const EditArticleBC = [
    {
      name: 'User',
      link: 'not-routing',
    },
    {
      name: 'Admin',
      link: '/user/admin',
    },
  ];
  return (
    <>
      <BaseLayout>
        <div className="flex justify-between mb-10">
          <Breadcrumb items={EditArticleBC} />
        </div>
      </BaseLayout>
    </>
  );
};
export default EditArticle;
