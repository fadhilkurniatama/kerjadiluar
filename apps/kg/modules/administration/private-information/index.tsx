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
import { validationSchemaPrivateInformation } from '../../../config/validation/administration';
import {
  useAdministrationStatus,
  useGetAllAdministration,
  usePrivateInformation,
  usePrivateInformationStatus,
} from '../../../hooks/administration/hook';
import { useProfile } from '../../../hooks/profile/hook';
import { optionsGender, optionsLastEducation } from '../constant';
import { useGetProvince } from '../../../hooks/administrative/hook';

export const PrivateInformation: FC = (): ReactElement => {
  type ValidationSchema = z.infer<typeof validationSchemaPrivateInformation>;

  const { setPrivateStatus, getPrivateStatus } = usePrivateInformationStatus();
  const { setAdministrationStatus } = useAdministrationStatus();
  const { data: getProfil } = useProfile();
  const getUserMe = getProfil?.data?.user;
  const { mutate } = usePrivateInformation();
  const { data: getAll } = useGetAllAdministration();
  const administrationData = getAll?.data?.biodata;

  const { data: province } = useGetProvince();
  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationSchemaPrivateInformation),
    mode: 'all',
    defaultValues: {
      full_name: '',
      gender: '',
      phone_number: '',
      birthdate: '',
      birthplace: '',
      address: '',
      last_education: '',
      nim: '',
      university: '',
      major: '',
      semester: 0,
      identity_number: '',
      province: '',
      province_id: '',
      regency: '',
      regency_id: '',
      district: '',
      district_id: '',
      village: '',
      village_id: '',
      postal_code: '',
    },
  });

  const onSubmit = handleSubmit((data) => {
    try {
      mutate(
        {
          ...data,
          birthdate: new Date(data.birthdate).toISOString(),
        },
        {
          onSuccess: () => {
            setPrivateStatus(true);
            setAdministrationStatus('onProgress');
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
        }
      );
    } catch (err) {
      setPrivateStatus(false);
    }
  });
  useEffect(() => {
    reset(getUserMe);
    reset(administrationData);
  }, [reset, getUserMe, administrationData]);

  return (
    <Accordion
      idAccordion={getPrivateStatus ? '' : 'privat-information'}
      title="Informasi Pribadi"
      disabled={getPrivateStatus ? true : false}
    >
      <form onSubmit={onSubmit}>
        <div className="lg:flex w-full gap-[55px]">
          <div className="w-full">
            <div className="form-label mb-3">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type="text"
                label={'Nama Lengkap Sesuai KTP'}
                name="full_name"
                placeholder={'Masukkan nama lengkap'}
                required
                status={errors.full_name ? 'error' : 'none'}
                message={errors.full_name?.message}
              />
            </div>
            <div className="form-label mb-3 ">
              <SelectField
                control={control}
                label="Jenis Kelamin"
                name="gender"
                placeholder="Pilih jenis kelamin"
                required={true}
                options={optionsGender}
                variant={'md'}
                error={errors.gender?.message}
                styletext="!text-black text-[10px]"
              />
            </div>
            <div className="form-label mb-3">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type="text"
                label={'Tempat Lahir'}
                name="birthplace"
                placeholder={'Masukkan tempat lahir'}
                required
                status={errors.birthplace ? 'error' : 'none'}
                message={errors.birthplace?.message}
              />
            </div>
            <div className="form-label mb-3 ">
              <SelectField
                control={control}
                label="Provinsi"
                name="province"
                placeholder="Pilih provinsi"
                required={true}
                options={optionsGender}
                variant={'md'}
                error={errors.province?.message}
                styletext="!text-black text-[10px]"
              />
            </div>
            <div className="form-label mb-3">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type="text"
                label={'Alamat Lengkap'}
                name={'address'}
                placeholder={'Masukkan alamat lengkap'}
                required={true}
                status={errors.address ? 'error' : 'none'}
                message={errors.address?.message}
              />
            </div>
            <div className="form-label mb-3">
              <TextField
                variant="md"
                control={control}
                type={'text'}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                label={'NIM atau NPM (optional)'}
                name={'nim'}
                placeholder={'Masukkan NIM atau NPM (optional)'}
                required={false}
                status={errors.nim ? 'error' : 'none'}
                message={errors.nim?.message}
              />
            </div>
            <div className="form-label mb-3">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type={'text'}
                label={'Program Studi (optional)'}
                name={'major'}
                placeholder={'Masukkan Program Studi (optional)'}
                required={false}
                status={errors.major ? 'error' : 'none'}
                message={errors.major?.message}
              />
            </div>
          </div>
          <div className="w-full">
            <div className="form-label mb-3">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type="text"
                label={'Nomor Induk Kependudukan'}
                name="identity_number"
                placeholder={'Masukkan nomor induk kependudukan'}
                required
                status={errors.identity_number ? 'error' : 'none'}
                message={errors.identity_number?.message}
              />
            </div>
            <div className="form-label mb-2">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type={'number'}
                label={'Nomor Handphone'}
                name={'phone_number'}
                placeholder={'Masukkan nomor handphone'}
                required
                status={errors.phone_number ? 'error' : 'none'}
                message={errors.phone_number?.message}
              />
            </div>
            <div className="form-label mb-2">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type={'date'}
                label={'Tanggal Lahir'}
                name={'birthdate'}
                placeholder={'Masukkan tanggal lahir'}
                required={true}
                status={errors.birthdate ? 'error' : 'none'}
                message={errors.birthdate?.message}
              />
            </div>
            <div className="form-label mb-3">
              <SelectField
                placeholder="Pilih pendidikan terakhir"
                control={control}
                label="Pendidikan Terakhir"
                name="last_education"
                required={true}
                options={optionsLastEducation}
                variant={'md'}
                error={errors.last_education?.message}
                styletext="!text-black text-[10px]"
              />
            </div>
            <div className="form-label mb-3">
              <TextField
                control={control}
                type="text"
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                variant="md"
                label={'Universitas Asal (optional)'}
                name={'university'}
                placeholder={'Masukkan universitas asal'}
                required={false}
                status={errors.university ? 'error' : 'none'}
                message={errors.university?.message}
              />
            </div>
            <div className="form-label mb-3">
              <label className="text-black text-[16px] font-bold">
                Semester (optional)
              </label>
              <input
                className="outline outline-none focus:outline-none !border-2 !border-grey-400 py-2 w-full rounded-md mt-2 px-3"
                type="number"
                name="semester"
                required={false}
                placeholder={'Masukkan semester terakhir'}
              />
            </div>
            <div className="flex w-full my-8 justify-end">
              <Button
                disabled={!isValid}
                className="my-4 w-[211px] rounded-[8px] disabled:bg-grey-300 disabled:text-white bg-primary-500 text-white font-bold p-3 text-1xl"
                type={'submit'}
              >
                Simpan Informasi Pribadi
              </Button>
              <ToastContainer />
            </div>
          </div>
        </div>
      </form>
    </Accordion>
  );
};
