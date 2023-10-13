'use client';
import {
  SelectField,
  TextField,
  Button,
} from '@kampus-gratis/components/atoms';
import { Accordion } from '../../../../../components/accordion/index';
import { optionsGender, optionsLastEducation } from '../constant';
import { FC, ReactElement, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { validationSchemaPrivateInformation } from '../../../../../config/validation/administrasi';

const PrivateInformation = () => {
  type ValidationSchema = z.infer<typeof validationSchemaPrivateInformation>;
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
    },
  });
  return (
    <div>
      <Accordion idAccordion="private-information" title="Informasi Pribadi">
        <div className="bg-white shadow-lg rounded-lg mt-5 w-full p-5">
          <div>
            <div className="flex w-full gap-[55px]">
              <div className="w-full grid grid-cols-2 gap-5">
                <div className="cols-left">
                  <div className="form-label mb-3">
                    <TextField
                      variant="md"
                      control={control}
                      className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                      type="text"
                      label={'Nama Lengkap'}
                      name="full_name"
                      placeholder={'Masukkan nama lengkap'}
                      // defaultValue={getUserMe?.full_name}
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
                      className="text-black"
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
                <div className="cols-right">
                  <div className="form-label mb-3">
                    {/* NOT FIX */}
                    <TextField
                      variant="md"
                      control={control}
                      className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                      type={'text'}
                      label={'Alamat Email'}
                      name={'major'}
                      placeholder={'Masukkan Alamat Email'}
                      required={true}
                      // status={errors.major ? 'error' : 'none'}
                      // message={errors.major?.message}
                    />
                    {/* NOT FIX */}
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
                      placeholder="Pilih pendidikan terakhir"
                      control={control}
                      label="Pendidikan Terakhir"
                      name="last_education"
                      required={true}
                      options={optionsLastEducation}
                      variant={'md'}
                      error={errors.last_education?.message}
                      className="text-black"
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
                    {/* <label className="text-black text-[16px] font-bold">
                      Semester (optional)
                    </label>
                    <input
                      className="outline outline-none focus:outline-none !border-2 !border-grey-400 py-2 w-full rounded-md mt-2 px-3"
                      type="number"
                      name="semester"
                      required={false}
                      placeholder={'Masukkan semester terakhir'}
                    /> */}
                    <TextField
                      variant="md"
                      control={control}
                      className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                      type={'number'}
                      label={'Semester (Optional)'}
                      name={'semester'}
                      placeholder={'Masukkan semester terakhir'}
                      required={false}
                      // status={errors.semester? 'error' : 'none'}
                      // message={errors.semester?.message}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Accordion>
    </div>
  );
};

export default PrivateInformation;
