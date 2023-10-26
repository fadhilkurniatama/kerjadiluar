'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  SelectField,
  TextField,
} from '@kampus-gratis/components/atoms';
import { Accordion } from '@kampus-gratis/components/molecules';
import { FC, ReactElement, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { z } from 'zod';
import { validationSchemaJobsInformation } from '../../../config/validation/administration';
import {
  useFamilyInformation,
  useGetAllAdministration,
  useJobInformationStatus,
  usePrivateInformationStatus,
} from '../../../hooks/administration/hook';
import {
  optionCollegeFeesPaid,
  optionLiveWith,
  optionOccupation,
  optionSalary,
} from '../constant';

export const JobsInformation: FC = (): ReactElement => {
  const { setJobStatus, getJobStatus } = useJobInformationStatus();
  const { getPrivateStatus } = usePrivateInformationStatus();
  const { mutate } = useFamilyInformation();
  const { data } = useGetAllAdministration();
  const administrationData = data?.data?.familial;

  type ValidationSchema = z.infer<typeof validationSchemaJobsInformation>;

  const {
    control,
    handleSubmit,
    formState: { isValid },
    reset,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationSchemaJobsInformation),
    mode: 'all',
    defaultValues: {
      father_name: '',
      father_occupation: '',
      father_salary: '',
      mother_name: '',
      mother_occupation: '',
      mother_salary: '',
      self_salary: '',
      self_occupation: '',
      live_with: '',
      tuition_payer: '',
    },
  });

  const onSubmit = handleSubmit((data) => {
    try {
      mutate(data, {
        onSuccess: () => {
          setJobStatus(true);
          toast.success('Berhasil Menyimpan Data', {
            position: 'top-right',
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light',
          });
        },
        onError: (error) => {
          toast.error(error && 'Gagal Menyimpan Data', {
            position: 'top-right',
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light',
          });
        },
      });
    } catch (err) {
      setJobStatus(false);
    }
  });
  useEffect(() => {
    reset(administrationData);
  }, [reset, administrationData]);

  return (
    <Accordion
      title="Informasi Pekerjaan"
      idAccordion={getJobStatus ? '' : 'privat-information'}
      disabled={getPrivateStatus ? (getJobStatus ? true : false) : true}
    >
      <form className="flex w-full flex-col" onSubmit={onSubmit}>
        <div className="lg:flex w-full gap-12 items-center">
          <div className="w-full">
            <TextField
              name={'father_name'}
              control={control}
              label={'Nama Ayah'}
              type={'text'}
              variant="md"
              required
              placeholder={'Masukan nama ayah'}
              className="outline outline-none focus:outline-none !border-2 !border-grey-200"
            />

            <TextField
              name={'mother_name'}
              control={control}
              label={'Nama Ibu'}
              variant="md"
              type={'text'}
              required
              placeholder={'Masukan nama ibu'}
              className="outline outline-none focus:outline-none !border-2 !border-grey-200"
            />
          </div>
          <div className="w-full">
            <SelectField
              variant="md"
              control={control}
              options={optionOccupation}
              name={'father_occupation'}
              label={'Pekerjaan Ayah'}
              required
              placeholder="Pilih pekerjaan ayah"
              styletext="!text-black text-[10px]"
            />

            <SelectField
              variant="md"
              control={control}
              options={optionOccupation}
              name={'mother_occupation'}
              label={'Pekerjaan Ibu'}
              required
              placeholder="Pilih pekerjaan ibu"
            />
          </div>
          <div className="w-full">
            <SelectField
              variant="md"
              control={control}
              options={optionSalary}
              name={'father_salary'}
              label={'Penghasilan Ayah'}
              required
              placeholder="Pilih penghasilan ayah"
            />

            <SelectField
              variant="md"
              control={control}
              options={optionSalary}
              name={'mother_salary'}
              label={'Penghasilan Ibu'}
              required
              placeholder="Pilih penghasilan ibu"
              styletext="!text-black text-[10px]"
            />
          </div>
        </div>
        <hr className="my-5 text-[#D9D9D9]" />
        <div className="lg:flex w-full gap-[55px]">
          <div className="w-full">
            <SelectField
              variant="md"
              control={control}
              options={optionOccupation}
              name={'self_occupation'}
              label={'Pekerjaan Sendiri'}
              required
              placeholder="Pilih pekerjaan sendiri"
              styletext="!text-black text-[10px]"
            />
            <SelectField
              variant="md"
              control={control}
              options={optionLiveWith}
              name={'live_with'}
              label={'Tinggal Dengan'}
              required
              placeholder="Pilih tinggal dengan"
              styletext="!text-black text-[10px]"
            />
          </div>
          <div className="w-full">
            <SelectField
              variant="md"
              control={control}
              options={optionCollegeFeesPaid}
              name={'tuition_payer'}
              label={'Biaya Kuliah Ditanggung Oleh'}
              required
              placeholder="Masukan biaya kuliah ditanggung oleh"
              styletext="!text-black text-[10px]"
            />
            <SelectField
              variant="md"
              control={control}
              options={optionSalary}
              name={'self_salary'}
              label={'Penghasilan Sendiri'}
              required
              placeholder="Masukan biaya kuliah ditanggung oleh"
              styletext="!text-black text-[10px]"
            />
            <div className="flex w-full my-8 justify-end">
              <Button
                disabled={!isValid}
                className="my-4 w-[211px] rounded-[8px] disabled:bg-grey-300 disabled:text-white bg-primary-500 text-white font-bold p-3 text-1xl"
                type={'submit'}
              >
                Simpan Informasi Pekerjaan
              </Button>
              <ToastContainer />
            </div>
          </div>
        </div>
      </form>
    </Accordion>
  );
};
