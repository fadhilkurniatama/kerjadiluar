'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  useFileInformationStatus,
  useGetAllAdministration,
  useSocialMediaInformation,
  useSocialMediaInformationStatus,
} from '@kampus-gratis/apps/kg/hooks/administration/hook';
import {
  Button,
  SelectField,
  TextField,
} from '@kampus-gratis/components/atoms';
import { Accordion, LoadingButton } from '@kampus-gratis/components/molecules';
import { useQueryClient } from '@tanstack/react-query';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { FC, ReactElement, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { FaInfoCircle } from 'react-icons/fa';
import { FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa6';
import 'react-toastify/dist/ReactToastify.css';
import { z } from 'zod';

const validationSchemaSocialMedia = z.object({
  instagram_followed: z.enum(['y'], {
    errorMap: () => ({ message: 'Anda harus follow Instagram Kampus Gratis' }),
  }),
  instagram_username: z.string().min(1, 'Username Instagram harus diisi'),
  tiktok_followed: z.enum(['y'], {
    errorMap: () => ({ message: 'Anda harus follow TikTok Kampus Gratis' }),
  }),
  tiktok_username: z.string().min(1, 'Username TikTok harus diisi'),
  youtube_subscribed: z.enum(['y'], {
    errorMap: () => ({ message: 'Anda harus subscribe YouTube Kampus Gratis' }),
  }),
  youtube_username: z.string().min(1, 'Username YouTube harus diisi'),
});

const optionsYesNo = [
  { label: 'Sudah', value: 'y' },
  { label: 'Belum', value: 'n' },
];

const VisitButton: FC<{
  username: string;
  baseUrl: string;
  Icon: any;
  platform: string;
}> = ({ username, baseUrl, Icon, platform }) => {
  if (!username) return null;

  return (
    <div className="flex items-center space-x-2">
      <Link
        href={`${baseUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className=" flex items-center transition-colors duration-200 font-medium text-blue-500"
      >
        {platform} Kampus Gratis <ExternalLink className="w-3 h-3 ml-1" />
      </Link>
    </div>
  );
};

export const SocialMediaInformation: FC = (): ReactElement => {
  type ValidationSchema = z.infer<typeof validationSchemaSocialMedia>;

  const queryClient = useQueryClient();
  const { getFileStatus } = useFileInformationStatus();
  const { setSocialMediaStatus } = useSocialMediaInformationStatus();
  const { mutate, isLoading } = useSocialMediaInformation();
  const { data: getAll } = useGetAllAdministration();

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
    watch,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationSchemaSocialMedia),
    mode: 'all',
    defaultValues: {
      instagram_username: '',
      tiktok_username: '',
      youtube_username: '',
    },
  });

  // Watch form values for live updates
  const instagramUsername = watch('instagram_username');
  const tiktokUsername = watch('tiktok_username');
  const youtubeUsername = watch('youtube_username');

  const onSubmit = handleSubmit((data) => {
    try {
      const payload = {
        instagram: data.instagram_username,
        tiktok: data.tiktok_username,
        youtube: data.youtube_username,
      };

      mutate(payload, {
        onSuccess: () => {
          setSocialMediaStatus(true);
          queryClient.invalidateQueries(['get-all-administration']);
          toast.success('Berhasil Menyimpan Data');
        },
        onError: (error) => {
          toast.error(error.response?.data.message || 'Gagal Menyimpan Data');
        },
      });
    } catch (err) {
      setSocialMediaStatus(false);
    }
  });

  useEffect(() => {
    const socialMedia = getAll?.data?.social_media;

    if (socialMedia.instagram && socialMedia.tiktok && socialMedia.youtube) {
      setSocialMediaStatus(true);
    }
  }, [getAll?.data?.social_media, setSocialMediaStatus]);

  useEffect(() => {
    if (getAll?.data?.social_media) {
      const socialMedia = getAll.data.social_media;
      reset({
        instagram_username: socialMedia.instagram || '',
        tiktok_username: socialMedia.tiktok || '',
        youtube_username: socialMedia.youtube || '',
      });
    }
  }, [getAll?.data?.social_media, reset]);

  return (
    <Accordion
      idAccordion={'social-media-information'}
      title="Informasi Media Sosial"
      disabled={!getFileStatus}
    >
      <form onSubmit={onSubmit}>
        <div className="cursor-text">
          <h2 className="text-2xl font-bold">Informasi Media Sosial</h2>
          <div className="p-4 bg-error-100 rounded-lg my-4 flex items-center gap-2 text-error-500">
            <FaInfoCircle size={18} className="" />
            <p className="text-sm  font-semibold">
              Data media sosial akan digunakan untuk keperluan verifikasi data,
              pastikan username yang anda masukkan benar.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[55px] gap-y-0">
          <div className="form-label mb-3">
            <SelectField
              control={control}
              label="Apakah anda sudah mem-follow Instagram Kampus Gratis?"
              name="instagram_followed"
              placeholder="Pilih jawaban"
              options={optionsYesNo}
              variant={'md'}
              styletext="text-[10px]"
              error={errors.instagram_followed?.message}
              required
            />
          </div>
          <div className="form-label mb-3">
            <div className="flex flex-col">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type="text"
                label="Username Instagram"
                name="instagram_username"
                placeholder="Masukkan username Instagram"
                status={errors.instagram_username ? 'error' : 'none'}
                message={errors.instagram_username?.message}
                hint={
                  <VisitButton
                    username={instagramUsername}
                    baseUrl="https://www.instagram.com/kampus.gratis/"
                    Icon={FaInstagram}
                    platform="Instagram"
                  />
                }
                required
              />
            </div>
          </div>

          <div className="form-label mb-3">
            <SelectField
              control={control}
              label="Apakah anda sudah mem-follow TikTok Kampus Gratis?"
              name="tiktok_followed"
              placeholder="Pilih jawaban"
              options={optionsYesNo}
              variant={'md'}
              styletext="text-[10px]"
              error={errors.tiktok_followed?.message}
              required
            />
          </div>
          <div className="form-label mb-3">
            <div className="flex flex-col">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type="text"
                label="Username TikTok"
                name="tiktok_username"
                placeholder="Masukkan username TikTok"
                status={errors.tiktok_username ? 'error' : 'none'}
                message={errors.tiktok_username?.message}
                hint={
                  <VisitButton
                    username={tiktokUsername}
                    baseUrl="https://www.tiktok.com/@kampusgratis.id"
                    Icon={FaTiktok}
                    platform="TikTok"
                  />
                }
                required
              />
            </div>
          </div>

          <div className="form-label mb-3">
            <SelectField
              control={control}
              label="Apakah anda sudah mem-subscribe YouTube Kampus Gratis?"
              name="youtube_subscribed"
              placeholder="Pilih jawaban"
              options={optionsYesNo}
              variant={'md'}
              styletext="text-[10px]"
              error={errors.youtube_subscribed?.message}
              required
            />
          </div>
          <div className="form-label mb-3">
            <div className="flex flex-col">
              <TextField
                variant="md"
                control={control}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                type="text"
                label="Username YouTube"
                name="youtube_username"
                placeholder="Masukkan username YouTube Kampus Gratis"
                status={errors.youtube_username ? 'error' : 'none'}
                message={errors.youtube_username?.message}
                hint={
                  <VisitButton
                    username={youtubeUsername}
                    baseUrl="https://www.youtube.com/@KampusGratis1"
                    Icon={FaYoutube}
                    platform="YouTube"
                  />
                }
                required
              />
            </div>
          </div>
        </div>

        <div className="flex w-full mt-4 justify-end">
          <Button
            className={`w-[211px] rounded-[8px] disabled:bg-grey-300 disabled:text-white bg-primary-500 text-white font-bold p-3 text-1xl 
            ${isLoading && 'cursor-not-allowed'}
            `}
            disabled={!isValid}
            type={'submit'}
            loading={isLoading && <LoadingButton />}
          >
            Simpan Media Sosial
          </Button>
        </div>
      </form>
    </Accordion>
  );
};
