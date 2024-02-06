'use client';

import { Card } from '@kampus-gratis/components/molecules';
import { useGetAllAdministration } from 'apps/kg/hooks/administration/hook';
import { ReactElement, useState } from 'react';
import { FileInformation } from '../file-information';
import { JobsInformation } from '../jobs-information';
import PopupStudyPlan from '../popup-study-plan';
import { PrivateInformation } from '../private-information';
import { Stepper } from '../stepper';

export const ContentAdministration = (): ReactElement => {
  const [isOpen, setIsOpen] = useState(false);

  const { data } = useGetAllAdministration();

  if (data?.status === 'ACCEPTED') {
    setIsOpen(true);
  }

  return (
    <div className="flex justify-center max-w-[1440px] mx-auto w-full mt-8">
      <Card hasImage={false} className={'bg-white rounded-[8px] w-full px-8'}>
        <div className="w-full relative">
          <Stepper />
          <PrivateInformation />
          <JobsInformation />
          <FileInformation />
          <PopupStudyPlan lookup={isOpen} onClose={() => setIsOpen(false)} />
        </div>
      </Card>
    </div>
  );
};
