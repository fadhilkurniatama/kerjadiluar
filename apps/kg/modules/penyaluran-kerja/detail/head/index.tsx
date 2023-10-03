import { FC, Fragment, ReactElement } from 'react';
import {
  useGetJobById,
  usePopUpJob,
} from '../../../../hooks/penyalurankerja/detail/hooks';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { LocationIcon } from '../../assets/icon/location';
import { DollarIcon } from '../../assets/icon/dollar';
import { CalenderIcon } from '../../assets/icon/calender';
import { ClockIcon } from '../../assets/icon/clock';
import { BagIcon } from '../../assets/icon/bag';
import { AnotherJob } from '../anotherjob';
import { Button } from '@kampus-gratis/components/atoms';
import { PopupAjukanLamran } from '../../../../components/penyalurankerja/popup';
import CheckList from '../../../../assets/icons/ic-checklist.svg';
import { InformationIcon } from '../../assets/icon/i-logo';

export const JobDetailModule: FC = (): ReactElement => {
  const params = useParams();
  console.log(params);
  const { id } = params;
  const { data } = useGetJobById(id);

  const jobDataDetail = data?.data;

  console.log(jobDataDetail);
  const { getPopupStatus, setPopupStatus } = usePopUpJob();

  const recruitmentDummy = '(Recruitment Industry)';
  return (
    <Fragment>
      <div className="px-10 py-10 lg:px-20 bg-[#E9F6FD]">
        <section className="block mb-10 lg:flex gap-20 flex-row">
          <Image
            src={jobDataDetail?.company_logo}
            alt="job-card"
            width={200}
            height={200}
            className="rounded"
          />
          <div className="py-4 w-full">
            <h1 className="text-2xl font-bold mb-7 text-neutral-900">
              {jobDataDetail?.position}
            </h1>
            <div className=" flex flex-row  justify-between place-items-center text-lg mb-7 w-full">
              <div className="flex">
                <LocationIcon />
                {jobDataDetail?.location}
              </div>
              <div className="flex">
                <h1 className="text-gray-400">
                  Terbuka Hingga{' '}
                  <span className="text-black font-semibold">
                    : {jobDataDetail?.closing_date?.slice(0, 10)}
                  </span>
                </h1>
              </div>
            </div>
            <h1 className=" flex place-items-center text-lg mb-7">
              <DollarIcon />
              Rp.{jobDataDetail?.min_salary} - {jobDataDetail?.max_salary}
            </h1>
          </div>
        </section>
        <section>
          <div className="flex flex-row">
            <div className="flex flex-row w-full">
              <div className="flex flex-row gap-6 w-full">
                <CalenderIcon />
                <div className="flex flex-col justify-center">
                  <h1 className="font-semibold">
                    {jobDataDetail?.workday?.[0]} -{' '}
                    {jobDataDetail?.workday?.slice(-1)}
                  </h1>
                  <h1>Hari Kerja</h1>
                </div>
              </div>
              <div className="flex flex-row gap-6 w-full">
                <ClockIcon />
                <div className="flex flex-col justify-center">
                  <h1 className="font-semibold">
                    {jobDataDetail?.workhour_start}-
                    {jobDataDetail?.workhour_end}
                  </h1>
                  <h1>Jam Kerja</h1>
                </div>
              </div>
              <div className="flex flex-row gap-6 w-full">
                <BagIcon />
                <div className="flex flex-col justify-center">
                  <h1 className="font-semibold">Full Time</h1>
                  <h1>Waktu Kerja</h1>
                </div>
              </div>
            </div>
            <div className="flex place-items-center justify-end w-full">
              <Button
                type="submit"
                className="bg-primary-500 text-white px-5 py-2 rounded-lg hover:bg-primary-600"
                onClick={() => setPopupStatus(true)}
              >
                Ajukan Lamaran
              </Button>
            </div>
          </div>
        </section>
      </div>
      <main className=" min-h-[80vh] py-4 ">
        <div className="px-10 py-10 lg:px-20">
          <section className="grid grid-cols-2 place-content-between gap-[200px]">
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
            <AnotherJob />
          </section>
        </div>
      </main>
      <PopupAjukanLamran
        icon={CheckList}
        lookup={getPopupStatus}
        image={jobDataDetail?.company_logo}
        popupTitle="Melamar Mudah Di Kampus Gratis"
        onClose={() => setPopupStatus(false)}
      >
        <div className="block space-y-5">
          <form action="" className="flex flex-col gap-8">
            <div className="space-y-2">
              <p className="justify-start flex">Nama Lengkap</p>
              <input
                type="text"
                name="fullName"
                id="fullName"
                className="border-2 rounded-lg w-full py-2 pl-3"
                placeholder="Nama Lengkap"
              />
            </div>
            <div className="space-y-2">
              <p className="justify-start flex">Nomor WhatsApp</p>
              <input
                type="number"
                name="noWhatsapp"
                id="noWhatsapp"
                className="border-2 rounded-lg w-full py-2 pl-3 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                placeholder="No Whatsapp"
              />
            </div>
            <hr />
            <div className="space-y-3">
              <h1 className="flex justify-start font-semibold">CV</h1>
              <div className="flex">
                <input
                  type="file"
                  name="cv"
                  id="cv"
                  className="w-full file:text-white file:cursor-pointer file:px-2 file:py-2 file:outline-0 border-2 rounded-l-lg file:bg-primary-500 file:rounded-l-lg file:border-0"
                  accept=".pdf"
                />
                <p className="bg-blue-300 text-gray-700 w-[200px] flex place-items-center justify-center rounded-r-lg">
                  .pdf
                </p>
              </div>
              <div className="flex justify-end place-items-center gap-2">
                <InformationIcon />
                <p className="text-gray-500">Max 3 MB</p>
              </div>
            </div>
            <hr />
            <div className="space-y-3">
              <h1 className="flex justify-start font-semibold">Portofolio</h1>
              <div className="flex">
                <input
                  type="file"
                  name="portofolio"
                  id="portofolio"
                  className="w-full file:text-white file:cursor-pointer file:px-2 file:py-2 border-2 rounded-l-lg file:bg-primary-500 file:rounded-l-lg file:border-0"
                  accept=".jpg,.jpeg,.pdf"
                />
                <p className="bg-blue-300 w-[200px] text-gray-700 flex place-items-center justify-center rounded-r-lg ">
                  .jpg,.jpeg,.pdf
                </p>
              </div>
              <div className="flex justify-end place-items-center gap-2">
                <InformationIcon />
                <p className="text-gray-500">Max 3 MB</p>
              </div>
            </div>
          </form>
          <div className="flex space-x-4 justify-end place-items-center">
            <p>Langkah 1 dari 2</p>
            <Button
              type="button"
              className="rounded-lg ease-in-out w-[100px] bg-primary-500 text-white py-2 hover:bg-primary-600"
              onClick={() => {
                setPopupStatus(false);
              }}
            >
              Lanjut
            </Button>
          </div>
        </div>
      </PopupAjukanLamran>
    </Fragment>
  );
};
