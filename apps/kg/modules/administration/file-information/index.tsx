'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Button, UploadField } from '@kampus-gratis/components/atoms';
import { Accordion, LoadingButton } from '@kampus-gratis/components/molecules';
import { useQueryClient } from '@tanstack/react-query';
import { FC, ReactElement, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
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
  const { setFileStatus } = useFileInformationStatus();
  const { getJobStatus } = useJobInformationStatus();

  type ValidationSchema = z.infer<typeof validationSchemaFileInformation>;
  const { mutate, isLoading } = useFileInformation();
  const { data, refetch } = useGetAllAdministration();
  const queryClient = useQueryClient();
  const administrationData = data?.data?.files;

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
        id_card: data.id_card[0],
        diploma_certificate: data.diploma_certificate[0],
        family_card: data.family_card[0],
        photo: data.photo[0],
        transcript: data.transcript[0],
        student_card: data.student_card[0],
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
            toast.success('Berhasil Menyimpan Data');
          },
          onError: (error) => {
            console.log(error);
            switch (error?.response?.status) {
              case 400:
                toast.error('Data tidak boleh kosong');
                break;
              case 500:
                toast.error('Server Error');
                break;
              case 413:
                toast.error('File terlalu besar');
                break;
              case 429:
                toast.error('Terlalu banyak request');
                break;
              default:
                toast.error('Gagal Menyimpan Data');
                break;
            }
          },
        }
      );
    } catch (err) {
      setFileStatus(false);
    }
    toast.dismiss();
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
            name={'id_card'}
            accepted=".jpg, .jpeg, .png"
            label={'Kartu Tanda Penduduk (KTP)'}
            variant={'md'}
            message={errors.id_card?.message?.toString()}
            status={errors.id_card ? 'error' : 'none'}
          />
          <UploadField
            variant="md"
            control={control}
            name={'family_card'}
            accepted=".jpg, .jpeg, .png"
            label={'Kartu Keluarga (KK)'}
            message={errors.family_card?.message?.toString()}
            status={errors.family_card ? 'error' : 'none'}
          />
          <UploadField
            variant="md"
            control={control}
            name={'photo'}
            accepted=".jpg, .jpeg, .png"
            label={'Foto Diri'}
            hint="Pas Foto menghadap depan untuk KTM nanti, Warna latar bebas"
            message={errors.photo?.message?.toString()}
            status={errors.photo ? 'error' : 'none'}
          />
          <UploadField
            variant="md"
            control={control}
            name={'student_card'}
            accepted=".jpg, .jpeg, .png"
            label={'Kartu Pelajar atau Kartu Tanda Mahasiswa (KTM)'}
            message={errors.student_card?.message?.toString()}
            status={errors.student_card ? 'error' : 'none'}
            hint="Tidak Wajib Sekarang, Bisa menyusul"
          />
          <UploadField
            variant="md"
            control={control}
            name={'transcript'}
            accepted=".jpg, .jpeg, .png"
            label={'Transkrip Nilai Terbaru'}
            message={errors.transcript?.message?.toString()}
            status={errors.transcript ? 'error' : 'none'}
            hint="Tidak Wajib Sekarang, Bisa menyusul"
          />
          <UploadField
            variant="md"
            control={control}
            name={'diploma_certificate'}
            accepted=".jpg, .jpeg, .png"
            label={'Ijazah terakhir'}
            message={errors.diploma_certificate?.message?.toString()}
            status={errors.diploma_certificate ? 'error' : 'none'}
            hint="Tidak Wajib Sekarang, Bisa menyusul"
          />
          <div className="flex w-full mt-4 justify-end">
            <Button
              className="w-[211px] rounded-[8px] bg-primary-500 disabled:bg-grey-300 text-white font-bold p-3 text-1xl"
              type={'submit'}
              disabled={isLoading}
            >
              {isLoading ? <LoadingButton /> : 'Simpan Informasi Berkas'}
            </Button>
          </div>
        </form>
      </Accordion>
    </>
  );
};
