'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Button, SelectField } from '@kampus-gratis/components/atoms';
import { Accordion } from '@kampus-gratis/components/molecules';
import { useQueryClient } from '@tanstack/react-query';
import { FC, ReactElement, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import 'react-toastify/dist/ReactToastify.css';
import { z } from 'zod';
import { validationSchemaFacultyInformation } from '../../../config/validation/administration';
import {
  useFacultyInformation,
  useGetAllAdministration,
  useJobInformationStatus,
} from '../../../hooks/administration/hook';
import { useFaculty } from '@kampus-gratis/apps/kg/hooks/study-plan/hook';
import { useGetAllMajor } from '@kampus-gratis/apps/kg/hooks/rencana-studi/hooks';
import { TMajorItem } from '@kampus-gratis/apps/kg/types/rencana-studi';

export const FacultyInformation: FC = (): ReactElement => {
  const { setJobStatus } = useJobInformationStatus();
  const { mutate } = useFacultyInformation();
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
    console.log(data);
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

  // useEffect(() => {
  //   reset(administrationData);
  // }, [reset, administrationData]);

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
              className="my-4 rounded-[8px] disabled:bg-grey-300 disabled:text-white bg-primary-500 text-white font-bold p-3 text-1xl"
              type={'submit'}
            >
              Simpan Fakultas dan Program Studi
            </Button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col w-full">
          <p className="">
            Kamu sudah mengambil
            <span className="font-bold text-red-500">
              {' '}
              Jurusan {administrationData[0].major_name}{' '}
            </span>
            , silahkan hubungi admin jika ingin mengubah data
          </p>
        </div>
      )}
    </Accordion>
  );
};
