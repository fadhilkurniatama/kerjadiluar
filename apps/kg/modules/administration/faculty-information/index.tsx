'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useGetAllMajor } from '@kampus-gratis/apps/kg/hooks/rencana-studi/hooks';
import { useFaculty } from '@kampus-gratis/apps/kg/hooks/study-plan/hook';
import { TMajorItem } from '@kampus-gratis/apps/kg/types/rencana-studi';
import { Button, SelectField } from '@kampus-gratis/components/atoms';
import { Accordion, LoadingButton } from '@kampus-gratis/components/molecules';
import { useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';
import { z } from 'zod';
import { validationSchemaFacultyInformation } from '../../../config/validation/administration';
import {
  useFacultyInformation,
  useFacultyInformationStatus,
  useGetAllAdministration,
} from '../../../hooks/administration/hook';

const ErrorMessage: FC<{ message: string }> = ({ message }) => {
  return (
    <div className="mb-6 p-6 bg-red-50 border-l-4 border-l-red-500 border border-red-200 rounded-lg">
      {message.includes(
        'https://youtube.com/@kampusgratis1?si=PTbzADNqDVHmkOlT'
      ) ? (
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-lg font-bold text-gray-900">
              Pendaftaran untuk perkuliahan yang dimulai bulan September 2024
              telah selesai.
            </p>
            <p className=" text-gray-800">
              Pendaftar baru beridentitas jelas PASTI diterima, dan bisa memulai
              proses kuliah di Januari 2025.
            </p>
          </div>
          <div className="pt-2">
            <p className="text-base font-bold text-gray-900">
              Pendaftaran kursus, pelatihan bootcamp masih dibuka.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <FaYoutube className="text-red-600 text-xl" />
              <span className="text-gray-700">
                Cek pengumuman kursus yang dibuka dengan subscribe
              </span>
              <Link
                href={message}
                target="_blank"
                className="text-blue-600 hover:text-blue-800 font-semibold hover:underline inline-flex items-center gap-1"
              >
                YouTube Kampus Gratis
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                  <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-sm text-red-600">{message}</p>
      )}
    </div>
  );
};

export const FacultyInformation: FC = (): ReactElement => {
  const { setFacultyStatus } = useFacultyInformationStatus();
  const { mutate, isLoading } = useFacultyInformation();
  const { data: facultyData } = useFaculty();
  const { data: majorData } = useGetAllMajor();
  const { data } = useGetAllAdministration();
  const queryClient = useQueryClient();
  const administrationData = data?.data?.studies;
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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
          setFacultyStatus(true);
          queryClient.invalidateQueries(['get-all-administration']);
          toast.success('Berhasil menyimpan data');
          setErrorMessage(null);
        },
        onError: (err) => {
          if (err.response?.data.message) {
            setErrorMessage(err.response?.data.message);
            return;
          }
          setErrorMessage(
            'https://youtube.com/@kampusgratis1?si=PTbzADNqDVHmkOlT'
          );
        },
      });
    } catch (err) {
      setFacultyStatus(false);
    }
  });

  useEffect(() => {
    if (administrationData?.length > 0) {
      setFacultyStatus(true);
    }
  }, [administrationData]);

  return (
    <Accordion
      title="Informasi Fakultas dan Program Studi"
      idAccordion={'faculty-information'}
      defaultOpen
    >
      {administrationData?.length === 0 ? (
        <form className="flex w-full flex-col" onSubmit={onSubmit}>
          {errorMessage && <ErrorMessage message={errorMessage} />}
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
              {isLoading ? <LoadingButton /> : 'Simpan dan Lanjutkan'}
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
          <div className="mt-4 rounded-lg">
            <h2 className="mb-1 text-2xl font-bold">Gabung grup pelajar</h2>
            <p className="mb-4 text-gray-600">
              Bergabunglah dengan grup pelajar kami di Telegram dan WhatsApp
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
                href="https://chat.whatsapp.com/KOT3DA2jGAD9i3itYw5bjl"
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
        <div className="flex-shrink-0">{icon}</div>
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
