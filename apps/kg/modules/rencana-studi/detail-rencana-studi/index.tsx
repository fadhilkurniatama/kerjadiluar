'use client';

import React, { FC, Suspense, useEffect, useState } from 'react';

import Image from 'next/image';
import { Tab } from '@headlessui/react';
import ImageDetail from './img/detail-pelatihan.png';
import { BreadCrumb, Button } from '@kampus-gratis/components/atoms';
import { IoShareSocial } from 'react-icons/io5';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import DeskripsiSection from './section/deskripsi';
import PertemuanSection from './section/pertemuan';
import SideSectionDetail from './section/side';
import { useGetDetailStudyPlan } from '../../../hooks/rencana-studi/hooks';
import { useRecoilValue } from 'recoil';
import { thumbnailDetail } from './store';

type PropsType = {
  id: string;
};

const DetailStudyplanModule: FC<PropsType> = ({ id }) => {
  
  const {data } = useGetDetailStudyPlan(id)

  const detailSubjects = data?.data

  const detailStudyPlanBreadcrumb = [
    {
      name: 'Beranda',
      link: '/',
    },
    {
      name: 'Rencana Studi',
      link: '/rencana-studi',
    },
    {
      name: `${detailSubjects?.name}`,
      link: `/detail-rencana-studi/${detailSubjects?.id}`,
    },
  ];
  const query = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const [active, setactive] = useState('deskripsi');

  const getSelectedThumbnail = useRecoilValue(thumbnailDetail);

  useEffect(() => {
    if (query.get('tab') === 'deskripsi') {
      setactive('deskripsi');
    } else if (query.get('tab') === 'pertemuan') {
      setactive('pertemuan');
    }
  }, [query, router, active]);
  return (
    <>
      <BreadCrumb bgColor="bg-neutral-50" items={detailStudyPlanBreadcrumb} />
      <main className="py-2 px-6 md:px-14 lg:px-16 bg-neutral-50 min-h-[calc(100vh-193px)] w-full overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex gap-5 max-h-max">
            <section className="w-full bg-white rounded-lg p-6">
              <Image
                src={getSelectedThumbnail}
                alt="detail-matakuliah"
                width={1000}
                height={500}
                className="object-cover rounded-lg shadow-md w-full mx-auto"
                priority
                sizes="100vw"
                quality={100}
              />
              <div className="flex mt-10">
                <section className="w-full flex flex-col gap-1">
                  <h1 className="text-xl font-semibold">
                    {detailSubjects?.name}
                  </h1>
                </section>
                <section className="basis-1/2 flex gap-2 justify-end items-center">
                  <Button
                    type="button"
                    className="flex py-2 px-3 rounded-md gap-2 justify-center items-center bg-primary-500 text-white"
                  >
                    Mengajukan
                  </Button>
                  <Button
                    type="button"
                    className="flex py-2 px-3 rounded-md gap-2 justify-center items-center border-2 border-primary-500 text-primary-500"
                  >
                    <p>Bagikan</p>
                    <IoShareSocial size={20} />
                  </Button>
                </section>
              </div>
              <div className="my-5">
                <Tab.Group>
                  <Tab.List
                    as={'div'}
                    className="flex gap-6 px-2 mb-10 text-lg font-medium border-b-2 text-neutral-400"
                  >
                    <Tab
                      className={`${
                        active === 'deskripsi'
                          ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                          : ''
                      } py-2 px-4 cursor-pointer`}
                      as={'div'}
                      onClick={() => {
                        setactive('deskripsi');
                        router.push(`${pathName}?tab=deskripsi`);
                      }}
                    >
                      Deskripsi
                    </Tab>
                    <Tab
                      className={`${
                        active === 'pertemuan'
                          ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                          : ''
                      } py-2 px-4 cursor-pointer`}
                      as={'div'}
                      onClick={() => {
                        setactive('pertemuan');
                        router.push(`${pathName}?tab=pertemuan`);
                      }}
                    >
                      Pertemuan
                    </Tab>
                  </Tab.List>
                  <Tab.Panels>
                    <Suspense fallback={'Loading...'}>
                      {active === 'deskripsi' && <DeskripsiSection data={detailSubjects} />}
                    </Suspense>
                    <Suspense fallback={'Loading...'}>
                      {active === 'pertemuan' && <PertemuanSection id={id} />}
                    </Suspense>
                  </Tab.Panels>
                </Tab.Group>
              </div>
            </section>
            <section className="basis-1/2 py-2 px-4">
              <SideSectionDetail />
            </section>
          </div>
        </div>
      </main>
    </>
  );
};

export default DetailStudyplanModule;
