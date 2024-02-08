'use client';

import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { Card } from '@kampus-gratis/components/molecules';
import { ReactElement, useEffect, useState } from 'react';
import {
  useAdministrationKonversi,
  useAdministrationStatus,
  useGetAllAdministration,
} from '../../../hooks/administration/hook';
import { ConversionInformation } from '../conversion-information';
import { FileInformation } from '../file-information';
import { JobsInformation } from '../jobs-information';
import PopupStudyPlan from '../popup-study-plan';
import { PrivateInformation } from '../private-information';
import { Stepper } from '../stepper';

export const ContentAdministration = (): ReactElement => {
  const [isOpen, setIsOpen] = useState(false);

  const { data, isLoading } = useGetAllAdministration();
  const { getAdministratsiKonversi } = useAdministrationKonversi();
  const { getAdministrationStatus } = useAdministrationStatus();

  useEffect(() => {
    data?.data?.details.status === 'ACCEPTED' && setIsOpen(true);
  }, [data, getAdministrationStatus]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <section className="px-8 md:px-14 lg:px-16 w-full">
      <div className="flex justify-center max-w-[1440px] mx-auto w-full mt-8">
        <Card hasImage={false} className={'bg-white rounded-[8px] w-full'}>
          <div className="w-full relative">
            {getAdministratsiKonversi ? (
              <>
                <Stepper />
                <PrivateInformation />
                <JobsInformation />
                <FileInformation />
              </>
            ) : (
              <ConversionInformation />
            )}
            <PopupStudyPlan lookup={isOpen} onClose={() => setIsOpen(false)} />
          </div>
        </Card>
      </div>
    </section>
  );
};
