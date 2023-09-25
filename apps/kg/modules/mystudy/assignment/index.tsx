'use client';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { useParams } from 'next/navigation';
import { BaseLayout } from '../../../components';
import { useMyStudyBreadCrumbsItems } from '../../../hooks/mystudy/common/hook';

const StudyPlanAssigmentModule = () => {
  const params = useParams();
  const { items } = useMyStudyBreadCrumbsItems({
    params,
    competencyDetailsName: 'tugas',
  });

  return (
    <BaseLayout title="Tugas">
      <BreadCrumb items={items} bgColor="bg-white" />
      <div>StudyPlanAssigmentModule</div>
    </BaseLayout>
  );
};

export default StudyPlanAssigmentModule;
