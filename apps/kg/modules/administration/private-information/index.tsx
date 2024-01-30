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
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { z } from 'zod';
import { validationSchemaPrivateInformation } from '../../../config/validation/administration';
import {
  useAdministrationKonversi,
  useAdministrationStatus,
  useGetAllAdministration,
  usePrivateInformation,
  usePrivateInformationStatus,
} from '../../../hooks/administration/hook';
import {
  useGetDistrict,
  useGetProvince,
  useGetRegency,
  useGetVillage,
} from '../../../hooks/administrative/hook';
import { useProfile } from '../../../hooks/profile/hook';
import { optionsGender, optionsLastEducation } from '../constant';

export const PrivateInformation: FC = (): ReactElement => {
  type ValidationSchema = z.infer<typeof validationSchemaPrivateInformation>;

  const { setPrivateStatus, getPrivateStatus } = usePrivateInformationStatus();
  const { setAdministrationStatus } = useAdministrationStatus();
  const { getAdministratsiKonversi } = useAdministrationKonversi();
  const { mutate } = usePrivateInformation();
  const { data: getProfil } = useProfile();
  const { data: getAll } = useGetAllAdministration();

  const getUserMe = getProfil?.data?.user;
  const administrationData = getAll?.data?.biodata;

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    watch,
    reset,
    setValue,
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
      semester: '',
      identity_number: '',
      province_id: '',
      regency_id: '',
      district_id: '',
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
          semester: parseInt(data.semester as string),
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
              toastId: 'biodata-administration',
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

  const watchProvince = watch('province_id');
  const watchRegency = watch('regency_id');
  const watchDistrict = watch('district_id');

  const { data: province } = useGetProvince();
  const { data: regency } = useGetRegency(watchProvince);
  const { data: district } = useGetDistrict(watchRegency);
  const { data: village } = useGetVillage(watchDistrict);

  const optionsProvince = province?.data?.map((item) => ({
    label: item.name,
    value: item.code,
  }));

  const optionsRegency = regency?.data?.map((item) => ({
    label: item.name,
    value: item.code,
  }));

  const optionsDistrict = district?.data?.map((item) => ({
    label: item.name,
    value: item.code,
  }));

  const optionsVillage = village?.data?.map((item) => ({
    label: item.name,
    value: item.code,
  }));

  const resetProvince = (e: string | number) => {
    setValue('province_id', e as string);
    setValue('regency_id', '');
    setValue('district_id', '');
    setValue('village_id', '');
  };

  const resetRegency = (e: string | number) => {
    setValue('province_id', watchProvince);
    setValue('regency_id', e as string);
    setValue('district_id', '');
    setValue('village_id', '');
  };

  useEffect(() => {
    reset(getUserMe);
    reset({
      ...administrationData,
      birthdate: administrationData?.birthdate?.split('T')[0],
      semester: administrationData?.semester?.toString(),
    });
  }, [reset, getUserMe, administrationData]);

  return (
    <Accordion
      idAccordion={getPrivateStatus ? '' : 'privat-information'}
      title="Informasi Pribadi"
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
            <div className="form-label mb-3">
              <SelectField
                control={control}
                label="Provinsi"
                name="province_id"
                placeholder="Pilih provinsi"
                required={true}
                options={optionsProvince}
                variant={'md'}
                error={errors.province_id ? 'Provinsi harus diisi' : ''}
                styletext="!text-black text-[10px]"
                helper={(e) => resetProvince(e)}
              />
            </div>
            <div className="form-label mb-3 ">
              <SelectField
                disabled={!watchRegency}
                control={control}
                label="Kecamatan"
                name="district_id"
                placeholder="Pilih Kecamatan"
                required={true}
                options={optionsDistrict}
                variant={'md'}
                error={errors.district_id?.message}
                styletext={`${
                  !watchRegency ? '!text-grey-400' : ''
                } !text-black text-[10px]`}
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
                label={`Universitas Asal ${
                  !getAdministratsiKonversi ? '(optional)' : ''
                }`}
                name={'university'}
                placeholder={'Masukkan universitas asal'}
                required={getAdministratsiKonversi}
                status={errors.university ? 'error' : 'none'}
                message={errors.university?.message}
              />
            </div>
            <div className="form-label mb-3">
              <TextField
                control={control}
                type="number"
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                variant="md"
                label={` Semester ${
                  !getAdministratsiKonversi ? '(optional)' : ''
                }`}
                name={'semester'}
                placeholder={'Masukkan semester'}
                required={getAdministratsiKonversi}
                status={errors.semester ? 'error' : 'none'}
                message={errors.semester?.message}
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
            <div className="form-label mb-3">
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
            <div className="form-label mb-3">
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
                disabled={!watchProvince}
                control={control}
                name="regency_id"
                label="Kota"
                placeholder="Pilih Kota"
                required={true}
                options={optionsRegency}
                variant={'md'}
                error={errors.regency_id ? 'Kota harus diisi' : ''}
                styletext={`${
                  !watchProvince ? '!text-grey-400' : ''
                } !text-black text-[10px]`}
                helper={(e) => resetRegency(e)}
              />
            </div>
            <div className="form-label mb-3">
              <SelectField
                disabled={!watchDistrict}
                control={control}
                label="Kelurahan / Desa"
                name="village_id"
                placeholder="Pilih Kelurahan"
                required={true}
                options={optionsVillage}
                variant={'md'}
                error={errors.village_id ? 'Kelurahan harus diisi' : ''}
                styletext={`${
                  !watchDistrict ? '!text-grey-400' : ''
                } !text-black text-[10px]`}
              />
            </div>
            <div className="form-label mb-3">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type="text"
                label={'Kode Pos'}
                name={'postal_code'}
                placeholder={'Masukkan kode pos'}
                required={true}
                status={errors.postal_code ? 'error' : 'none'}
                message={errors.postal_code ? 'Kode pos harus diisi' : ''}
              />
            </div>
            <div className="form-label mb-3">
              <TextField
                variant="md"
                control={control}
                type={'text'}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                name={'nim'}
                label={`NIM atau NPM ${
                  !getAdministratsiKonversi ? '(optional)' : ''
                }`}
                placeholder={'Masukkan NIM atau NPM'}
                required={getAdministratsiKonversi}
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
                label={`Program Studi ${
                  !getAdministratsiKonversi ? '(optional)' : ''
                }`}
                name={'major'}
                placeholder={'Masukkan Program Studi'}
                required={getAdministratsiKonversi}
                status={errors.major ? 'error' : 'none'}
                message={errors.major?.message}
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
            </div>
          </div>
        </div>
      </form>
    </Accordion>
  );
};
