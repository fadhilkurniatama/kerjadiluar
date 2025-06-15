'use client';
// import EmptyState from '@kampus-gratis/apps/kg/components/empty-state';
import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { FC, ReactElement, useEffect, useState } from 'react';
import { MdArrowDropDown } from 'react-icons/md';
import { TesMinatBakatBreadcrumb } from '../../constant';
import { useGetSubjectDetailsById } from '../../../../hooks/mystudy/subject-detail/hook';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import FeatureCard from '../../common/feature-card';
// import { TDataSession } from '../../../types/subjectDetails';
// import { SessionSection } from './session';

export const TesBakatGenderModule: FC = (): ReactElement => {
  //   const { subjectId } = useParams();
  //   const { data, isLoading } = useGetSubjectDetailsById(subjectId as string);

  // TODO | masih coba ganti ke genderId
  const { genderId } = useParams();
  const { data, isLoading } = useGetSubjectDetailsById(genderId as string);

  const [isOpen, setIsOpen] = useState('pendahuluan');

  const dataSubjectDetails = data?.data?.subject;
  const overview = data?.data?.overview;
  const dataSessions = data?.data?.sessions;
  const thumbnailImg = dataSubjectDetails?.thumbnail.includes('.')
    ? dataSubjectDetails.thumbnail
    : '';

  const genderBreadcrumb = [
    ...TesMinatBakatBreadcrumb,
    {
      name: 'Tes Bakat',
      // link: `/tes-minat-bakat/${genderId}`,
      link: `/tes-minat-bakat/bakat/genderId`,
    },
  ];

  useEffect(() => {
    if (dataSubjectDetails?.name != undefined)
      document.title = `Pelajaran-Ku | ${dataSubjectDetails?.name} | PKBM`;

    if (
      typeof window !== 'undefined' &&
      dataSubjectDetails?.name != undefined
    ) {
      window.gtag('config', 'G-YWYY60L1FX', {
        page_title: `Studi-Ku ${dataSubjectDetails?.name} | Kampus Gratis`,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    }
  }, [dataSubjectDetails]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  // if (!dataSubjectDetails)
  //   return <EmptyState text="Oops! Mata Pelajaran ini belum tersedia." />;

  return (
    <>
      <BreadCrumb items={genderBreadcrumb} bgColor="bg-grey-100" />
      <div className="max-w-[1440px] mx-auto bg-blue-50 border-l-4 border-blue-500 p-2 sm:p-5 mb-3 sm:mb-4 mt-3 sm:mt-4">
        <h3 className="text-lg sm:text-md md:text-lg font-bold text-sky-700 mb-1">
          Temukan Karier yang Tepat!
        </h3>
        <p className="text-gray-600 text-xs sm:text-sm">
          Tes ini dirancang untuk membantu Anda menemukan bidang profesi yang
          paling sesuai dengan minat dan bakat berdasarkan jenis kelamin Anda
        </p>
      </div>
      <div className="bg-[#2970CC] lg:flex flex-col pt-10 px-8 md:px-16 2xl:px-0 w-full mx-auto pb-10 relative">
        <h1 className="text-white font-bold text-[28px] leading-none text-center mb-16">
          Pilih Jenis Kelamin
          <span className="text-orange-base"> Terlebih Dahulu! </span>
        </h1>
        <div className="sm:flex justify-center items-center lg:w-full relative w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            <FeatureCard
              src={'/images/tes-minat-bakat/laki-laki.svg'}
              imageSize="w-40 h-40 md:w-44 md:h-44"
              alt="Laki - Laki"
              title="Laki - Laki"
              titleColor="text-blue-500"
              buttonText="Pilih"
              buttonColor="bg-blue-base hover:opacity-90 transition"
              href="/tes-minat-bakat/riwayat-quiz"
            />
            <FeatureCard
              src={'/images/tes-minat-bakat/perempuan.svg'}
              imageSize="w-40 h-40 md:w-44 md:h-44"
              alt="Perempuan"
              title="Perempuan"
              titleColor="text-pink-500"
              buttonText="Pilih"
              buttonColor="bg-blue-base hover:opacity-90 transition"
              href="/tes-minat-bakat/riwayat-quiz"
            />
          </div>
        </div>
        <div className="w-full flex justify-center sm:justify-start px-6 md:px-16 mt-5">
          <Link
            href={`/tes-minat-bakat`}
            className="inline-flex items-center text-white hover:opacity-90 transition font-medium text-xs sm:text-sm"
          >
            <FaArrowLeft className="mr-1 sm:mr-2" /> Kembali
          </Link>
        </div>
      </div>

      {/* <BreadCrumb className="px-5" items={studyBreadcrumb} bgColor="bg-white" />
      <div className="mx-auto px-[7%] my-8 flex flex-col gap-y-7 max-w-[1440px] w-full">
        <div className="flex flex-col gap-y-[30px] items-center">
          <h3 className="text-black text-[28px] text-center font-bold">
            {dataSubjectDetails?.name}
          </h3>
          <div className="w-full h-[253px]">
            <Image
              src={thumbnailImg}
              alt={`${dataSubjectDetails?.name}-image`}
              width={1400}
              height={250}
              className="h-full object-cover rounded-lg mx-auto"
            />
          </div>
          <p className="text-lg font-normal text-neutral-800 text-justify">
            {dataSubjectDetails?.description
              ? dataSubjectDetails?.description
              : dataSubjectDetails?.name}
          </p>
        </div>

        <div className="flex flex-col gap-5 select-none">
          {overview?.link && (
            <div className="flex flex-col">
              <div className="bg-white rounded-lg">
                <button
                  onClick={() =>
                    isOpen == '' ? setIsOpen(`pendahuluan`) : setIsOpen('')
                  }
                  className={`px-[30px] py-[14px] bg-primary-500 text-white flex justify-between items-center rounded-lg text-black cursor-pointer w-full`}
                >
                  <p className="text-lg font-medium">Pendahuluan</p>
                  <MdArrowDropDown
                    className={`text-3xl relative ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-bold text-primary-500">
              Pertemuan Belajar:
            </h4>
            <p className="text-lg font-medium text-primary-500">
              {dataSessions?.length} Pertemuan
            </p>
          </div>
          {dataSessions &&
            dataSessions?.map((session: TDataSession, index: number) => (
              <SessionSection
                key={index}
                index={index}
                session={session}
                subjectSession={dataSessions}
              />
            ))}
        </div>
      </div> */}
    </>
  );
};
