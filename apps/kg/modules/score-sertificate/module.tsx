'use client';
import { Tab } from '@headlessui/react';
import { FC, ReactElement } from 'react';
import { useSetRecoilState } from 'recoil';

// import { CertificateSection } from "./section/certificate";
// import ScoreSection from "./section/score/score";
import { ShowDetailStatus } from '../../recoil/atoms/score-sertificate';
import { BreadCrumb } from '../../components/bread-crumb/index';
import { scoreBreadCumbs } from './constant';
import { BaseLayout } from '../../components';
import ScoreSection from './section/score/score';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';
import { CertificateSection } from './section/certificate/certificate';

export const ScoreModule: FC = (): ReactElement => {
  const setDetailStatus = useSetRecoilState(ShowDetailStatus);
  return (
    <BaseLayout>
      <BreadCrumb items={scoreBreadCumbs} bgColor="bg-gray-50" />
      <section className="py-1 bg-[#FAFAFA] dark:bg-gray-900 px-6 md:px-14 lg:px-16">
        <main className="max-w-[1440px] mx-auto min-h-[80vh] py-4">
          <Tab.Group>
            <Tab.List
              as={'div'}
              className="flex gap-6 px-2 mb-10 text-lg font-medium border-b-2 text-neutral-400"
            >
              <Tab
                as={'div'}
                onClick={() => {
                  setDetailStatus(false);
                }}
              >
                {({ selected }) => (
                  /* Use the `selected` state to conditionally style the selected tab. */
                  <div
                    className={`${
                      selected
                        ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                        : ''
                    } py-2 px-4 cursor-pointer`}
                  >
                    Nilai
                  </div>
                )}
              </Tab>
              <Tab as={'div'}>
                {({ selected }) => (
                  /* Use the `selected` state to conditionally style the selected tab. */
                  <div
                    className={`${
                      selected
                        ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                        : ''
                    } py-2 px-4 cursor-pointer`}
                  >
                    Sertifikat
                  </div>
                )}
              </Tab>
            </Tab.List>
            <Tab.Panels>
              <Tab.Panel>
                <ScoreSection />
              </Tab.Panel>
              <Tab.Panel>
                <CertificateSection />
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>
        </main>
      </section>
      <FooterCredit />
    </BaseLayout>
  );
};
