'use client';
import BaseLayout from '../../../../modules/base/BaseLayout';
import Breadcrumb from '../../../../components/breadcrumb/Breadcrumb';
import { FC, ReactElement } from 'react';
import { EditArticleModule } from '../../../../modules/article/editarticle';

const EditArticle: FC = (): ReactElement => {
  const EditArticleBC = [
    {
      name: 'Sekilas Ilmu',
      link: '/sekilas-ilmu',
    },
    {
      name: 'Edit Artikel',
      link: '/sekilas-ilmu/editarticle',
    },
  ];
  return (
    <>
      <BaseLayout>
        <div className="flex justify-between mb-10">
          <Breadcrumb items={EditArticleBC} />
        </div>
        <EditArticleModule />
      </BaseLayout>
    </>
  );
};
export default EditArticle;
