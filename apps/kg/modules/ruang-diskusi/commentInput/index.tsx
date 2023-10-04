import { useQueryClient } from '@tanstack/react-query';
import {
  useCreateComment,
  useCreateReply,
} from '../../../hooks/ruang-diskusi/hooks';
import React, { ChangeEvent, FC, useState } from 'react';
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
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { isImageInputOpen, selectedPostId } from '../store';
import { type } from 'os';
import { DraggableImageInput } from '../../../components/draggableImageInput';

type TCommentInputProps = {
  id: string;
  type: string;
  discussion_id?: string;
};

export const CommentInput: FC<TCommentInputProps> = ({
  id,
  type,
  discussion_id,
}) => {
  type ValidationSchema = z.infer<typeof validationSchema>;
  const { mutate, isLoading, isSuccess } = useCreateComment(id);
  const {
    mutate: mutateReply,
    isLoading: isLoadingReply,
    isSuccess: isSuccessReply,
  } = useCreateReply(id);

  const [isImageOpen, setIsImageOpen] = useRecoilState(isImageInputOpen);
  const setSelectedPosId = useSetRecoilState(selectedPostId);
  const getSelectedPostId = useRecoilValue(selectedPostId);
  const queryClient = useQueryClient();

  const [file, setFile] = useState<any>();
  const [fileAvatar, setFileAvatar] = useState();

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
    image: z
      .array(
        z
          .any()
          .refine(
            (files: File) =>
              files !== undefined && files?.size <= MAX_FILE_SIZE,
            'Ukuran maksimum adalah 3mb.'
          )
          .refine(
            (files: File) => ACCEPTED_MEDIA_TYPES.includes(files?.type),
            'hanya menerima .jpg, .jpeg, .png, .webp, dan .mp4.'
          )
      )
      .optional(),
  });

  // const validationSchema = z.object({
  //   title: z
  //     .string()
  //     .min(5, { message: 'Min. 5 Karakter' })
  //     .max(250, { message: 'Maks. 250 Karakter' }),
  //   content: z.string().max(1000, { message: 'Isi diskusi melebihi batas' }),
  //   image: z
  //     .any()
  //     .refine(
  //       (files: File) => files !== undefined && files?.size <= MAX_FILE_SIZE,
  //       'Ukuran maksimum adalah 3mb.'
  //     )
  //     .refine(
  //       (files: File) => ACCEPTED_MEDIA_TYPES.includes(files?.type),
  //       'hanya menerima .jpg, .jpeg, .png, .webp, dan .mp4.'
  //     )
  //     .optional(),
  // });

  // const validationSchema = z.object({
  //   title: z
  //     .string()
  //     .min(5, { message: 'Min. 5 Karakter' })
  //     .max(250, { message: 'Maks. 250 Karakter' }),
  //   content: z.string().max(1000, { message: 'Isi diskusi melebihi batas' }),
  //   image: z
  //     .any()
  //     .refine(
  //       (files: File) => files !== undefined && files !== null,
  //       'File tidak boleh kosong'
  //     )
  //     .refine(
  //       (files: File) => files !== undefined && files?.size <= MAX_FILE_SIZE,
  //       'Ukuran maksimum adalah 3mb.'
  //     )
  //     .refine(
  //       (files: File) =>
  //         files !== undefined && ACCEPTED_MEDIA_TYPES.includes(files?.type),
  //       'Hanya menerima file dengan tipe .pdf'
  //     ),
  // });

  const {
    control,
    handleSubmit,
    reset,
    register,
    formState: { isValid, errors },
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationSchema),
    mode: 'all',
    defaultValues: {
      content: '',
      image: undefined,
    },
  });

  // {
  //   isSuccessReply && queryClient.invalidateQueries(['comment-get-by-id', id]);
  // }

  // console.log(errors);

  const onSubmit = handleSubmit(async (data) => {
    const tempData = {
      ...data,
      image: data.image ? data.image[0] : undefined,
    };

    try {
      type === 'comment'
        ? mutate(tempData, {
            onSuccess: () => {
              queryClient.invalidateQueries(['comment-get-by-id', id]);
              reset();
              console.log(tempData);
            },
          })
        : mutateReply(tempData, {
            onSuccess: () => {
              queryClient.invalidateQueries([
                'comment-get-by-id',
                discussion_id,
              ]);
              reset();
              // console.log(data);
            },
          });
    } catch (err) {
      console.log('Gagal Create Comment');
    }
  });

  return (
    <div className="h-fit">
      <form onSubmit={onSubmit} className="h-fit">
        <div>
          <div className="flex items-center justify-between w-full gap-4 px-3 py-3 rounded-md bg-neutral-100 text-neutral-500 z-40">
            <Controller
              name="content"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  className="w-full px-2 text-xs bg-transparent outline-none bg-neutral-100 text-neutral-700 md:text-sm z-50"
                  placeholder="Ketikan Balasan Disini"
                />
              )}
            />

            <section className="flex items-center gap-2 text-lg lg:text-xl z-10">
              <Button
                disabled={!isValid}
                type="button"
                //   type="submit"
                className="flex items-center justify-center text-sm font-bold transition-colors duration-300 ease-in-out hover:opacity-75 z-50"
                onClick={() => {
                  setSelectedPosId(id);
                  if (getSelectedPostId === id) {
                    setIsImageOpen(!isImageOpen);
                  }
                }}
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
        </div>
        <section
          className={`border-[1px] border-neutral-300 rounded-md flex flex-col justify-center items-center ${
            isImageOpen && getSelectedPostId === id
              ? 'block max-h-[1000px] transition-all duration-500 opacity-100 ease-in-out translate-y-3 p-2 m-4 -mt-2'
              : 'none max-h-0 transition-all duration-300 opacity-0 ease-out -translate-y-12'
          }`}
        >
          <DraggableImageInput
            className={`border-none  ${
              !(isImageOpen && getSelectedPostId === id)
                ? '!cursor-default none !h-0 -z-50'
                : 'min-h-[80px]'
            }`}
            name={'image'}
            variant={'lg'}
            control={control}
            status={errors.image ? 'error' : undefined}
            disabled={!(isImageOpen && getSelectedPostId === id)}
            labelStyle={isImageOpen ? 'cursor-pointer' : ''}
            // message={errors.images?.message}
          />
          <p> {errors.image && errors.image.message}</p>
        </section>
      </form>
    </div>
  );
};
