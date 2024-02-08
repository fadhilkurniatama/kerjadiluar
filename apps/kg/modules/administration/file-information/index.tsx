'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Button, UploadField } from '@kampus-gratis/components/atoms';
import { Accordion } from '@kampus-gratis/components/molecules';
import { useQueryClient } from '@tanstack/react-query';
import { FC, ReactElement, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { z } from 'zod';
import { validationSchemaFileInformation } from '../../../config/validation/administration';
import {
  useAdministrationStatus,
  useFileInformation,
  useFileInformationStatus,
  useGetAllAdministration,
  useJobInformationStatus,
} from '../../../hooks/administration/hook';

export const FileInformation: FC = (): ReactElement => {
  const { setAdministrationStatus } = useAdministrationStatus();
  const { setFileStatus, getFileStatus } = useFileInformationStatus();
  const { getJobStatus } = useJobInformationStatus();

  type ValidationSchema = z.infer<typeof validationSchemaFileInformation>;
  const { mutate } = useFileInformation();
  const { data, refetch } = useGetAllAdministration();
  const queryClient = useQueryClient();
  const administrationData = data?.data?.file;

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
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
      student_card: undefined,
    },
  });

  const onSubmit = handleSubmit((data) => {
    try {
      const payload = {
        id_card:
          (!administrationData || !administrationData.id_card) &&
          data.id_card[0],
        diploma_certificate:
          (!administrationData || !administrationData.diploma_certificate) &&
          data.diploma_certificate[0],
        family_card:
          (!administrationData || !administrationData.family_card) &&
          data.family_card[0],
        photo:
          (!administrationData || !administrationData.photo) && data.photo[0],
        transcript:
          (!administrationData || !administrationData.transcript) &&
          data.transcript[0],
        student_card:
          (!administrationData || !administrationData.student_card) &&
          data.student_card[0],
      };

      mutate(
        {
          ...payload,
        },
        {
          onSuccess: () => {
            setFileStatus(true);
            queryClient.invalidateQueries(['get-all-administration']);
            setAdministrationStatus('finished');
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
        idAccordion={'file-information'}
        disabled={!getJobStatus}
      >
        <form onSubmit={onSubmit}>
          <UploadField
            control={control}
            disabled={administrationData?.id_card ? true : false}
            name={'id_card'}
            required
            accepted=".jpg, .jpeg, .png"
            label={'Kartu Tanda Penduduk (KTP)'}
            variant={'md'}
            message={errors.id_card?.message?.toString()}
            status={errors.id_card ? 'error' : 'none'}
          />
          <UploadField
            variant="md"
            disabled={administrationData?.family_card ? true : false}
            control={control}
            required
            name={'family_card'}
            accepted=".jpg, .jpeg, .png"
            label={'Kartu Keluarga (KK)'}
            message={errors.family_card?.message?.toString()}
            status={errors.family_card ? 'error' : 'none'}
          />
          <UploadField
            variant="md"
            disabled={administrationData?.photo ? true : false}
            control={control}
            required
            name={'photo'}
            accepted=".jpg, .jpeg, .png"
            label={'Foto Diri'}
            message={errors.photo?.message?.toString()}
            status={errors.photo ? 'error' : 'none'}
          />
          <UploadField
            variant="md"
            disabled={administrationData?.student_card ? true : false}
            control={control}
            required
            name={'student_card'}
            accepted=".jpg, .jpeg, .png"
            label={'KTM'}
            message={errors.student_card?.message?.toString()}
            status={errors.student_card ? 'error' : 'none'}
          />
          <UploadField
            variant="md"
            disabled={administrationData?.transcript ? true : false}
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
            disabled={administrationData?.diploma_certificate ? true : false}
            control={control}
            required
            name={'diploma_certificate'}
            accepted=".pdf"
            label={'Ijazah terakhir'}
            message={errors.diploma_certificate?.message?.toString()}
            status={errors.diploma_certificate ? 'error' : 'none'}
          />
          <div className="flex w-full my-8 justify-end">
            <Button
              disabled={
                !isValid ||
                (administrationData?.id_card &&
                  administrationData?.family_card &&
                  administrationData?.photo &&
                  administrationData?.student_card &&
                  administrationData?.transcript &&
                  administrationData?.diploma_certificate)
              }
              className="my-4 w-[211px] rounded-[8px] bg-primary-500 disabled:bg-grey-300 text-white font-bold p-3 text-1xl"
              type={'submit'}
            >
              Simpan Informasi Berkas
            </Button>
          </div>
        </form>
      </Accordion>
    </>
  );
};
