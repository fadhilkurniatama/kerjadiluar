'use client';
import Image from 'next/image';
import { FC, ReactElement, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Accordion } from '../../../../../components/accordion/index';
import { Button, UploadField } from '@kampus-gratis/components/atoms';
import { validationSchemaFileInformation } from '../../../../../config/validation/administrasi';

const FileInformation = () => {
  type ValidationSchema = z.infer<typeof validationSchemaFileInformation>;

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    watch,
    reset,
  } = useForm<ValidationSchema>({
    mode: 'all',
    resolver: zodResolver(validationSchemaFileInformation),
    defaultValues: {
      id_card: undefined,
      diploma_certificate: undefined,
      family_card: undefined,
      photo: undefined,
      transcript: undefined,
      letter_of_recommendation: undefined,
    },
  });
  return (
    <div>
      <Accordion idAccordion="file-information" title="Pemberkasan">
        <div className="bg-white shadow-lg rounded-lg mt-5 w-full p-5">
          <form>
            <div className="w-full grid grid-cols-2 gap-5">
              <div className="cols-left">
                <div className="form-label mb-3">
                  <UploadField
                    control={control}
                    required
                    name={'id_card'}
                    accepted=".jpg, .jpeg, .pdf"
                    label={'Kartu Tanda Penduduk (KTP)'}
                    variant={'md'}
                    message={errors.id_card?.message?.toString()}
                    status={errors.id_card ? 'error' : 'none'}
                  />
                </div>
                <div className="form-label mb-3">
                  <UploadField
                    variant="md"
                    control={control}
                    required
                    name={'diploma_certificate'}
                    accepted=".pdf"
                    label={'Ijazah terakhir'}
                    message={errors.diploma_certificate?.message?.toString()}
                    status={errors.diploma_certificate ? 'error' : 'none'}
                  />
                </div>
                <div className="form-label mb-3">
                  <UploadField
                    variant="md"
                    control={control}
                    required
                    name={'family_card'}
                    accepted=".jpg, .jpeg, .pdf"
                    label={'Kartu Keluarga (KK)'}
                    message={errors.family_card?.message?.toString()}
                    status={errors.family_card ? 'error' : 'none'}
                  />
                </div>
              </div>
              <div className="cols-right">
                <div className="form-label mb-3">
                  <UploadField
                    variant="md"
                    control={control}
                    required
                    name={'photo'}
                    accepted=".jpg, .jpeg, .pdf"
                    label={'Pas Foto'}
                    message={errors.photo?.message?.toString()}
                    status={errors.photo ? 'error' : 'none'}
                  />
                </div>
                <div className="form-label mb-3">
                  <UploadField
                    variant="md"
                    control={control}
                    required
                    name={'transcript'}
                    accepted=".pdf"
                    label={'Transkrip Nilai Terbaru'}
                    message={errors.transcript?.message?.toString()}
                    status={errors.transcript ? 'error' : 'none'}
                  />
                </div>
                <div className="form-label mb-3">
                  <UploadField
                    variant="md"
                    control={control}
                    required
                    name={'letter_of_recommendation'}
                    accepted=".pdf"
                    label={'Surat Rekomendasi'}
                    message={errors.letter_of_recommendation?.message?.toString()}
                    status={errors.letter_of_recommendation ? 'error' : 'none'}
                  />
                </div>
              </div>
            </div>
          </form>
        </div>
      </Accordion>
    </div>
  );
};

export default FileInformation;
