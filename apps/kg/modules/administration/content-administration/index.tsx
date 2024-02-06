'use client';

import { Card } from '@kampus-gratis/components/molecules';
import { ReactElement } from 'react';
import { FileInformation } from '../file-information';
import { JobsInformation } from '../jobs-information';
import { PrivateInformation } from '../private-information';
import { Stepper } from '../stepper';

export const ContentAdministration = (): ReactElement => {
  return (
    <div className="flex justify-center max-w-[1440px] mx-auto w-full mt-8">
      <Card hasImage={false} className={'bg-white rounded-[8px] w-full px-8'}>
        <div className="w-full relative">
          <Stepper />
          <PrivateInformation />
          <JobsInformation />
          <FileInformation />
        </div>
      </Card>
    </div>
  );
};
