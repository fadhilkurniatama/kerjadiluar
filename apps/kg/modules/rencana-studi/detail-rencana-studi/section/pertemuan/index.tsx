'use client';

import { Disclosure } from '@headlessui/react';
import React, { FC } from 'react';
import { RiArrowUpSLine } from 'react-icons/ri';
import { TDetailStudyPlanSessions } from '../../../../../types/rencana-studi';
import { useGetSessionsDetailStudyPlan } from '../../../../../hooks/rencana-studi/hooks';

const PertemuanSection: FC<any> = ({ id }) => {
  const { data } = useGetSessionsDetailStudyPlan(id);

  return (
    <div className="flex flex-col gap-3">
      {data?.data?.length === 0 ? (
        <div>Tidak Ada Data.</div>
      ) : (
        <>
          {data?.data?.map((item: TDetailStudyPlanSessions, i: number) => (
            <div key={i}>
              <Disclosure>
                {({ open }) => (
                  <>
                    <Disclosure.Button className="flex w-full justify-between rounded-lg bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200">
                      <div>
                        <h3 className="font-semibold">
                          Pertemuann {item.number}
                        </h3>
                        <p className="font-normal">{item.title}</p>
                      </div>
                      <RiArrowUpSLine
                        className={`${
                          open ? 'rotate-180 transform' : ''
                        } h-5 w-5 text-primary-800`}
                      />
                    </Disclosure.Button>
                    <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm text-gray-500">
                      {item.description}
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            </div>
          ))}
          {data?.data?.map((item: TDetailStudyPlanSessions, i: number) => (
            <div key={i}>
              <Disclosure>
                {({ open }) => (
                  <>
                    <Disclosure.Button className="flex w-full justify-between rounded-lg bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200">
                      <div>
                        <h3 className="font-semibold">
                          Pertemuann {item.number}
                        </h3>
                        <p className="font-normal">{item.title}</p>
                      </div>
                      <RiArrowUpSLine
                        className={`${
                          open ? 'rotate-180 transform' : ''
                        } h-5 w-5 text-primary-800`}
                      />
                    </Disclosure.Button>
                    <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm text-gray-500">
                      {item.description}
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default PertemuanSection;
