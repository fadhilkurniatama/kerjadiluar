'use client';
import { Accordion } from '../../../../../components/accordion/index';
import { FC, ReactElement, useEffect } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  optionOccupation,
  optionSalary,
  optionCollegeFeesPaid,
  optionLiveWith,
} from '../constant';
import {
  Button,
  SelectField,
  TextField,
} from '@kampus-gratis/components/atoms';
import { validationSchemaJobsInformation } from '../../../../../config/validation/administrasi';

const JobInformation = () => {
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

  return (
    <div>
      <Accordion idAccordion="job-information" title="Informasi Pekerjaan">
        <div className="bg-white shadow-lg rounded-lg mt-5 w-full p-5">
          <div>
            <div className="w-full grid grid-cols-3 gap-5">
              <div className="cols-left">
                <div className="form-label mb-3">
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
                </div>
                <div className="form-label mb-3">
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
              </div>
              <div className="cols-middle">
                <div className="form-label mb-3">
                  <SelectField
                    variant="md"
                    control={control}
                    options={optionOccupation}
                    name={'father_occupation'}
                    label={'Pekerjaan Ayah'}
                    required
                    placeholder="Pilih pekerjaan ayah"
                    className="text-black"
                  />
                </div>
                <div className="form-label mb-3">
                  <SelectField
                    variant="md"
                    control={control}
                    options={optionOccupation}
                    name={'mother_occupation'}
                    label={'Pekerjaan Ibu'}
                    required
                    placeholder="Pilih pekerjaan ibu"
                    className="text-black"
                  />
                </div>
              </div>
              <div className="cols-right">
                <div className="form-label mb-3">
                  <SelectField
                    variant="md"
                    control={control}
                    options={optionSalary}
                    name={'father_salary'}
                    label={'Penghasilan Ayah'}
                    required
                    placeholder="Pilih penghasilan ayah"
                    className="text-black"
                  />
                </div>
                <div className="form-label mb-3">
                  <SelectField
                    variant="md"
                    control={control}
                    options={optionSalary}
                    name={'mother_salary'}
                    label={'Penghasilan Ibu'}
                    required
                    placeholder="Pilih penghasilan ibu"
                    className="text-black"
                  />
                </div>
              </div>
            </div>
            <div className="w-full grid grid-cols-2 gap-5">
              <div className="cols-left">
                <div className="form-label mb-3">
                  <SelectField
                    variant="md"
                    control={control}
                    options={optionOccupation}
                    name={'self_occupation'}
                    label={'Pekerjaan Sendiri'}
                    required
                    placeholder="Pilih pekerjaan sendiri"
                    className="text-black"
                  />
                </div>
                <div className="form-label mb-3">
                  <SelectField
                    variant="md"
                    control={control}
                    options={optionLiveWith}
                    name={'live_with'}
                    label={'Tinggal Dengan'}
                    required
                    placeholder="Pilih tinggal dengan"
                    className="text-black"
                  />
                </div>
              </div>
              <div className="cols-right">
                <div className="form-label mb-3">
                  <SelectField
                    variant="md"
                    control={control}
                    options={optionCollegeFeesPaid}
                    name={'tuition_payer'}
                    label={'Biaya Kuliah Ditanggung Oleh'}
                    required
                    placeholder="Masukan biaya kuliah ditanggung oleh"
                    className="text-black"
                  />
                </div>
                <div className="form-label mb-3">
                  <SelectField
                    variant="md"
                    control={control}
                    options={optionSalary}
                    name={'self_salary'}
                    label={'Penghasilan Sendiri'}
                    required
                    placeholder="Masukan biaya kuliah ditanggung oleh"
                    className="text-black"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Accordion>
    </div>
  );
};

export default JobInformation;
