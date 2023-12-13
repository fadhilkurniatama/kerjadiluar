'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Button, UploadField } from '@kampus-gratis/components/atoms';
import { Accordion } from '@kampus-gratis/components/molecules';
import { FC, ReactElement, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { z } from 'zod';
import { validationSchemaFileInformation } from '../../../config/validation/administration';
import {
  useAdministrationStatus,
  useFileInformation,
  useFileInformationStatus,
  useGetAllAdministration,
  useJobInformationStatus,
  usePrivateInformationStatus,
} from '../../../hooks/administration/hook';

export const FileInformation: FC = (): ReactElement => {
  const { setAdministrationStatus } = useAdministrationStatus();
  const { setFileStatus, getFileStatus } = useFileInformationStatus();
  const { getJobStatus } = useJobInformationStatus();
  const { getPrivateStatus } = usePrivateInformationStatus();

  type ValidationSchema = z.infer<typeof validationSchemaFileInformation>;
  const { mutate } = useFileInformation();
  const { data, refetch } = useGetAllAdministration();
  const administrationData = data?.data?.file;

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    watch,
    reset,
  } = useForm<ValidationSchema>({
    mode: 'onSubmit',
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

  const onSubmit = handleSubmit((data) => {
    try {
      mutate(
        {
          ...data,
          id_card: data.id_card[0] as File,
          diploma_certificate: data.diploma_certificate[0] as File,
          family_card: data.family_card[0] as File,
          photo: data.photo[0] as File,
          transcript: data.transcript[0] as File,
          letter_of_recommendation: data.letter_of_recommendation[0] as File,
        },
        {
          onSuccess: () => {
            setFileStatus(true);
            setAdministrationStatus('finished');
            setFileStatus(true);
            refetch();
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
      setFileStatus(false);
    }
  });
  useEffect(() => {
    reset(administrationData);
  }, [reset, administrationData]);

  return (
    <>
      <Accordion
        title="Informasi Berkas"
        idAccordion={getFileStatus ? '' : 'file-information'}
        disabled={
          getPrivateStatus
            ? getJobStatus
              ? getFileStatus
                ? true
                : false
              : true
            : true
        }
      >
        <form onSubmit={onSubmit}>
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

          <div className="flex w-full my-8 justify-end">
            <Button
              disabled={!isValid}
              className="my-4 w-[211px] rounded-[8px] disabled:bg-grey-300 disabled:text-white bg-primary-500 text-white font-bold p-3 text-1xl"
              type={'submit'}
            >
              Simpan Informasi Berkas
            </Button>
            <ToastContainer />
          </div>
        </form>
      </Accordion>
    </>
  );
};
