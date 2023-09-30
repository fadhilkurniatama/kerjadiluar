import { useQueryClient } from '@tanstack/react-query';
import { useCreateComment } from '../../../hooks/ruang-diskusi/hooks';
import React, { FC } from 'react';
import { FaTelegramPlane } from 'react-icons/fa';
import { MdCameraAlt } from 'react-icons/md';
import { z } from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  TextField,
  UploadDragbleField,
} from '@kampus-gratis/components/atoms';

type TCommentInputProps = {
  id: string;
};

export const CommentInput: FC<TCommentInputProps> = ({ id }) => {
  type ValidationSchema = z.infer<typeof validationSchema>;
  const { mutate, isLoading, isSuccess } = useCreateComment(id);

  const queryClient = useQueryClient();

  const MAX_FILE_SIZE = 3 * 1024 * 1024;
  const ACCEPTED_MEDIA_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'video/mp4',
  ];

  const validationSchema = z.object({
    content: z.string().max(1000, { message: 'Isi diskusi melebihi batas' }),
    images: z.optional(
      z
        .any()
        .refine(
          (files: File) => files !== undefined && files?.size <= MAX_FILE_SIZE,
          'Ukuran maksimum adalah 3mb.'
        )
        .refine(
          (files: File) => ACCEPTED_MEDIA_TYPES.includes(files?.type),
          'hanya menerima .jpg, .jpeg, .png, .webp, dan .mp4.'
        )
    ),
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid, errors },
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationSchema),
    mode: 'all',
    defaultValues: {
      content: '',
      images: undefined,
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
    try {
      mutate(data, {
        onSuccess: () => {
          queryClient.invalidateQueries(['comment-get-by-id', id]);
          reset(data);
          console.log(data);
        },
      });
    } catch (err) {
      console.log('Gagal Create Comment');
    }
  });

  return (
    <div>
      <form onSubmit={onSubmit}>
        <div
          //   htmlFor="content"
          className="flex items-center justify-between w-full gap-4 px-3 py-3 rounded-md bg-neutral-100 text-neutral-500 "
        >
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="text"
                className="w-full px-2 text-xs bg-transparent outline-none bg-neutral-100 text-neutral-700 md:text-sm"
                placeholder="Ketikan Balasan Disini"
              />
            )}
          />
          <section className="border-[1px] p-2 -mt-2 border-neutral-300 rounded-md flex flex-col justify-center items-center m-4 gap-2">
            <UploadDragbleField
              className="border-none min-h-[80px]"
              name={'images'}
              variant={'lg'}
              control={control}
              status={errors.images ? 'error' : undefined}
              // message={errors.images?.message}
            />
          </section>
          <section className="flex items-center gap-2 text-lg lg:text-xl">
            <Button
              disabled={!isValid}
              type="button"
              //   type="submit"
              className="flex items-center justify-center text-sm font-bold transition-colors duration-300 ease-in-out hover:opacity-75"
            >
              <MdCameraAlt className="text-neutral-600 " size={20} />
            </Button>

            <Button
              disabled={!isValid}
              type="submit"
              className="flex items-center justify-center text-sm font-bold transition-colors duration-300 ease-in-out hover:opacity-75"
            >
              <FaTelegramPlane
                className="text-version3-500 text-[#106FA4]"
                size={20}
              />
            </Button>
          </section>
        </div>
      </form>
    </div>
  );
};
