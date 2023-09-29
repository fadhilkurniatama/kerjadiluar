import { FC, Fragment, ReactElement } from 'react';
import { useGetJobById } from '../../../../hooks/penyalurankerja/detail/hooks';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { LocationIcon } from '../../assets/icon/location';
import { DollarIcon } from '../../assets/icon/dollar';
import { CalenderIcon } from '../../assets/icon/calender';
import { ClockIcon } from '../../assets/icon/clock';
import { BagIcon } from '../../assets/icon/bag';

export const JobDetailModule: FC = (): ReactElement => {
  const params = useParams();
  console.log(params);
  const { id } = params;
  const { data } = useGetJobById(id);

  const jobDataDetail = data?.data;

  console.log(jobDataDetail);

  const recruitmentDummy = '(Recruitment Industry)';
  return (
    <Fragment>
      <div className="px-10 py-10 lg:px-20 bg-[#E9F6FD]">
        <section className="block mb-10 lg:flex gap-20">
          <Image
            src={jobDataDetail?.company_logo}
            alt="job-card"
            width={200}
            height={200}
            className="rounded"
          />
          <div className="py-4">
            <h1 className="text-2xl font-bold mb-7 text-neutral-900">
              {jobDataDetail?.position}
            </h1>
            <h1 className=" flex place-items-center text-lg mb-7">
              <LocationIcon />
              {jobDataDetail?.location}
            </h1>
            <h1 className=" flex place-items-center text-lg mb-7">
              <DollarIcon />
              Rp.{jobDataDetail?.min_salary} - {jobDataDetail?.max_salary}
            </h1>
          </div>
        </section>
        <section className="flex flex-row gap-10">
          <div className="flex flex-row gap-6">
            <CalenderIcon />
            <div className="flex flex-col justify-center">
              <h1 className="font-semibold">{jobDataDetail?.workday}</h1>
              <h1>Hari Kerja</h1>
            </div>
          </div>
          <div className="flex flex-row gap-6">
            <ClockIcon />
            <div className="flex flex-col justify-center">
              <h1 className="font-semibold">
                {jobDataDetail?.workhour_start}-{jobDataDetail?.workhour_end}
              </h1>
              <h1>Jam Kerja</h1>
            </div>
          </div>
          <div className="flex flex-row gap-6">
            <BagIcon />
            <div className="flex flex-col justify-center">
              <h1 className="font-semibold">Full Time</h1>
              <h1>Waktu Kerja</h1>
            </div>
          </div>
        </section>
      </div>
      <main className=" min-h-[80vh] py-4 ">
        <div className="px-10 py-10 lg:px-20">
          <section className="flex">
            <div className="space-y-10 w-full">
              <div className="flex flex-col">
                <h1 className="font-semibold text-lg pb-3">Tipe Kontrak</h1>
                <h1 className="text-[16px]">Full Time</h1>
              </div>
              <div className="flex flex-col">
                <h1 className="font-semibold text-lg pb-3">Posisi</h1>
                <h1 className="text-[16px]">
                  {jobDataDetail?.position} {recruitmentDummy}
                </h1>
              </div>
              <div className="flex flex-col">
                <h1 className="font-semibold text-lg pb-3">Jenis Industri</h1>
                <h1 className="text-[16px]">Education</h1>
              </div>
              <div className="flex flex-col">
                <h1 className="font-semibold text-lg pb-3">
                  Tentang Perusahaan
                </h1>
                <h1 className="text-[16px]">{jobDataDetail?.description}</h1>
              </div>
              <div className="flex flex-col">
                <h1 className="font-semibold text-lg pb-3">Lokasi Kerja</h1>
                <h1 className="text-[16px]">{jobDataDetail?.location}</h1>
              </div>
              <div className="flex flex-col">
                <h1 className="font-semibold text-lg pb-3">
                  Deskripsi Pekerjaan
                </h1>
                <h1 className="text-[16px]">{jobDataDetail?.description}</h1>
              </div>
              <div className="flex flex-col">
                <h1 className="font-semibold text-lg pb-3">Tunjangan</h1>
                <h1 className="text-[16px]">{jobDataDetail?.location}</h1>
              </div>
              <div className="flex flex-col">
                <h1 className="font-semibold text-lg pb-3">Syarat Pelamar</h1>
                <h1 className="text-[16px]">{jobDataDetail?.description}</h1>
              </div>
              <div className="flex flex-col">
                <h1 className="font-semibold text-lg pb-3">
                  Proses Perekrutan
                </h1>
                <h1 className="text-[16px]">{jobDataDetail?.description}</h1>
              </div>
            </div>
            <div className="flex flex-col place-items-start w-[500px]">
              <h1 className="text-lg font-bold">Lowongan Lain Untukmu</h1>
            </div>
          </section>
        </div>
      </main>
    </Fragment>
  );
};
