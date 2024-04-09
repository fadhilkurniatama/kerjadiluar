import {
  BreadCrumb,
  Button,
  LoadingSpinner,
} from '@kampus-gratis/components/atoms';
import Image from 'next/image';
import { useParams, usePathname, useRouter } from 'next/navigation';
import React from 'react';
import Content from './assets/content.svg';
import { StudiKuBreadCumbs } from 'apps/kg/utils/constantStudiKu';
import { useGetSubjectDetailsById } from 'apps/kg/hooks/mystudy/subject-detail/hook';

const PenilaianPengajarModule: React.FC = () => {
  const { subjectId } = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const { data, isLoading } = useGetSubjectDetailsById(subjectId as string);

  const handleStart = () => {
    router.push(`${pathname}/mulai`);
  };

  const penilaianPengajarBreadcrumb = [
    ...StudiKuBreadCumbs,
    {
      name: data?.data?.subject.name,
      link: `/studi-ku/${subjectId}`,
    },
    {
      name: 'Penilaian Pengajar',
      link: `/studi-ku/${subjectId}/penilaian-pengajar`,
    },
  ];

  if (isLoading) return <LoadingSpinner />;

  return (
    <>
      <BreadCrumb items={penilaianPengajarBreadcrumb} />
      <div className=" w-full max-w-[1440px] mx-auto min-h-(calc(100vh-192px))">
        <div className="px-3 space-y-5">
          <div className="bg-white py-[32px] px-4 rounded mt-5">
            <h1 className="text-2xl font-semibold">Penilaian Pengajar</h1>
          </div>
          <div className=" bg-white px-3 py-2 rounded">
            <div className="bg-blue-200 text-blue-base px-4 py-5 rounded">
              <p>
                Pilihlah keterangan nilai yang paling mewakili penilaian Anda
                terhadap instruktur.
              </p>
              <p>
                Keterangan: Sangat Baik, Baik, Biasa Saja, Tidak Baik, Sangat
                Tidak baik
              </p>
            </div>
            <div className="flex flex-col justify-center w-full pt-10 mb-10">
              <Image
                src={Content}
                alt={'content-images'}
                width={200}
                height={200}
                className="w-full h-full rounded-xl"
              />
              <div className=" w-full pt-5 flex justify-center">
                <Button
                  type="button"
                  className=" bg-blue-base w-[300px] rounded-md py-2 text-white"
                  onClick={handleStart}
                >
                  Mulai
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PenilaianPengajarModule;
