'use client';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { useParams } from 'next/navigation';
import { BaseLayout } from '../../../components';
import { useMyStudyBreadCrumbsItems } from '../../../hooks/mystudy/common/hook';
import { Status } from './status';

const StudyPlanAssigmentModule = () => {
  const params = useParams();
  const { items } = useMyStudyBreadCrumbsItems({
    params,
    competencyDetailsName: 'tugas',
  });

  return <h1>ini tugasss</h1>;
};

export default StudyPlanAssigmentModule;

{
  /* <BreadCrumb items={items} bgColor="bg-white" /> */
}
{
  /* <Status /> */
}
