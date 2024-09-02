'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useGetAllMajor } from '@kampus-gratis/apps/kg/hooks/rencana-studi/hooks';
import { useFaculty } from '@kampus-gratis/apps/kg/hooks/study-plan/hook';
import { TMajorItem } from '@kampus-gratis/apps/kg/types/rencana-studi';
import { Button, SelectField } from '@kampus-gratis/components/atoms';
import { Accordion, LoadingButton } from '@kampus-gratis/components/molecules';
import { useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { FC, ReactElement } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaTelegram, FaWhatsapp } from 'react-icons/fa6';
import 'react-toastify/dist/ReactToastify.css';
import { z } from 'zod';
import { validationSchemaFacultyInformation } from '../../../config/validation/administration';
import {
  useFacultyInformation,
  useGetAllAdministration,
  useJobInformationStatus,
} from '../../../hooks/administration/hook';

export const FacultyInformation: FC = (): ReactElement => {
  const { setJobStatus } = useJobInformationStatus();
  const { mutate, isLoading } = useFacultyInformation();
  const { data: facultyData } = useFaculty();
  const { data: majorData } = useGetAllMajor();
  const { data } = useGetAllAdministration();
  const queryClient = useQueryClient();
  const administrationData = data?.data?.studies;

  type ValidationSchema = z.infer<typeof validationSchemaFacultyInformation>;

  const {
    control,
    handleSubmit,
    watch,
    formState: { isValid, errors },
    reset,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationSchemaFacultyInformation),
    mode: 'all',
    defaultValues: {
      faculty_id: '',
      major_id: '',
    },
  });

  const watchFaculty = watch('faculty_id');

  const facultyOption = facultyData?.data.map((item) => ({
    label: item.name,
    value: item.id,
  }));

  const majorOption = majorData?.data
    .filter((item: TMajorItem) => item.faculty_id === watchFaculty)
    .map((item: TMajorItem) => ({
      label: item.name,
      value: item.id,
    }));

  const onSubmit = handleSubmit((data) => {
    try {
      mutate(data, {
        onSuccess: () => {
          queryClient.invalidateQueries(['get-all-administration']);
          toast.success('Berhasil Menyimpan Data');
        },
        onError: (error) => {
          toast.error(error.response?.data.message || 'Gagal Menyimpan Data');
        },
      });
    } catch (err) {
      setJobStatus(false);
    }
  });

  return (
    <Accordion
      title="Informasi Fakultas dan Program Studi"
      idAccordion={'faculty-information'}
      defaultOpen
    >
      {administrationData?.length === 0 ? (
        <form className="flex w-full flex-col" onSubmit={onSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[55px] gap-y-3">
            <SelectField
              variant="md"
              control={control}
              options={facultyOption}
              name={'faculty_id'}
              label={'Pilih Fakultas'}
              required
              placeholder="Pilih Fakultas"
              styletext="!text-black text-[10px]"
              error={errors.faculty_id?.message}
            />
            <SelectField
              variant="md"
              control={control}
              options={majorOption}
              name={'major_id'}
              label={'Pilih Jurusan'}
              disabled={!watchFaculty}
              placeholder="Pilih Jurusan"
              required
              error={errors.major_id?.message}
            />
          </div>
          <div className="flex w-full mt-8 justify-end">
            <Button
              className="my-4 w-[250px] rounded-[8px] disabled:bg-grey-300 disabled:text-white bg-primary-500 text-white font-bold p-3 text-1xl disabled:cursor-not-allowed"
              type={'submit'}
              disabled={!isValid || isLoading}
            >
              {isLoading ? (
                <LoadingButton />
              ) : (
                'Simpan Fakultas dan Program Studi'
              )}
            </Button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col w-full">
          <p className="text-2xl font-bold">
            Kamu sudah mengambil
            <span className="font-bold text-success-500">
              {' '}
              Jurusan {administrationData[0].major_name}
            </span>
          </p>
          <p className="text-gray-600">
            <span className="font-bold">Mata kuliah otomatis dipaketkan</span>{' '}
            sesuai dengan jurusan yang dipilih. Jadi, Kamu tidak perlu memilih
            mata kuliah lagi.
          </p>
          {/* <div className="">
            <h2 className="mt-4 text-2xl font-bold">
              Tahapan Pendaftaran, Orientasi dan Pengurusan KRS (Kartu Rencana
              Studi)
            </h2>
            <ol className="pl-4 mt-2 list-decimal text-lg">
              <li>Pendaftaran Mahasiswa Baru</li>
              <li>Orientasi dan Pengurusan KRS</li>
              <li>Kuliah dimulai</li>
            </ol>
          </div> */}
          <div className="mt-4 rounded-lg">
            <h2 className="mb-1 text-2xl font-bold">
              Gabung grup mahasiswa baru
            </h2>
            <p className="mb-4 text-gray-600">
              Bergabunglah dengan grup mahasiswa baru kami di Telegram dan
              WhatsApp
            </p>
            <div className="flex gap-2 flex-col sm:flex-row">
              <CommunityCard
                title="Grup Telegram"
                description="Bergabung dengan kami di Telegram."
                icon={<FaTelegram size={32} className="text-blue-500" />}
                buttonText="Gabung"
                href="https://t.me/+GY8KkO-tDyo3OWI1"
              />
              <CommunityCard
                title="Grup WhatsApp"
                description="Bergabung dengan kami di WhatsApp."
                icon={<FaWhatsapp size={32} className="text-green-500" />}
                buttonText="Gabung"
                href="https://chat.whatsapp.com/Lj6HdtudxXQA73Y68Mcfrs"
              />
            </div>
          </div>
        </div>
      )}
    </Accordion>
  );
};

const CommunityCard = ({
  title,
  description,
  icon,
  buttonText,
  href,
}: {
  title: string;
  description: string;
  icon: ReactElement;
  buttonText: string;
  href: string;
}) => {
  return (
    <div className="w-full flex flex-col lg:flex-row gap-4 items-center justify-between p-4 bg-white border border-gray-300 rounded-lg shadow-sm">
      <div className="flex items-center">
        <div className="flex-shrink-0 ">{icon}</div>
        <div className="ml-4">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
      <Link
        href={href}
        passHref
        target="_blank"
        className="px-4 py-2 w-full lg:w-max text-center font-semibold text-white bg-blue-base rounded-md"
      >
        {buttonText}
      </Link>
    </div>
  );
};
