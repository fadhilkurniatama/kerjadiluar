import { FC, ReactElement, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { object, z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Button,
  TextField,
  UploadDragbleField,
} from '@kampus-gratis/components/atoms';
import { RxCross1 } from 'react-icons/rx';
import { RiSendPlaneFill } from 'react-icons/ri';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { isModalOpen, selectedCommentId, selectedPostId } from '../../store';
import Image from 'next/image';
import {
  useUpdateDiscussion,
  useGetCommentById,
  useUpdateComment,
} from '../../../../hooks/ruang-diskusi/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { TCommentResponse } from '../../../../types/ruang-diskusi';

export const PostEditModal: FC = (): ReactElement => {
  const getSelectedPostId = useRecoilValue(selectedPostId);
  const queryClient = useQueryClient();

  type ValidationSchema = z.infer<typeof validationSchema>;
  const { data } = useGetCommentById(getSelectedPostId as string);
  const discussionData = data?.data;

  const MAX_FILE_SIZE = 3 * 1024 * 1024;
  const ACCEPTED_MEDIA_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'video/mp4',
  ];
  const { mutate, isLoading } = useUpdateDiscussion(getSelectedPostId);
  const { mutate: mutateComment } = useUpdateComment(getSelectedPostId);

  const [isEdit, setIsEdit] = useState(false);
  const setOptionOpen = useSetRecoilState(isModalOpen);
  const validationSchema = z.object({
    title: z
      .string()
      .min(5, { message: 'Min. 5 Karakter' })
      .max(250, { message: 'Maks. 250 Karakter' }),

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
      title: discussionData?.title,
      content: discussionData?.content,
      images: discussionData?.images[0],
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
    try {
      mutate(data, {
        onSuccess: () => {
          queryClient.invalidateQueries(['get-all-discussion']);
          setOptionOpen(false);
          reset(data);
          console.log(data);
        },
      });
    } catch (err) {
      console.log('Gagal Mengunggah');
    }
  });

  return (
    <section className="bg-neutral-50 min-w-[500px] max-w-[700px]">
      <header className=" flex justify-center border-b-[0.5px] pt-2 pb-4 border-neutral-300  relative">
        <h1 className="text-lg font-bold text-neutral-900">Edit Diskusi</h1>
        <RxCross1
          className="absolute right-0 text-xl cursor-pointer text-neutral-400"
          onClick={() => {
            setOptionOpen(false);
          }}
        />
      </header>
      <main className="px-4 py-8">
        <form onSubmit={onSubmit}>
          <TextField
            required
            labelClassName="!text-sm text-left !font-normal"
            type="text"
            variant="md"
            control={control}
            name={'title'}
            placeholder="Ketik judul diskusi kamu"
            label="Judul Diskusi"
            className="!h-[46px] text-sm !rounded-[8px] !border-[1px] !border-[#c8bdbd]"
            status={errors.title ? 'error' : undefined}
            message={errors.title?.message}
          />
          <p className="mb-5 -mt-2 text-xs text-neutral-400">
            Maks. 250 karakter
          </p>

          <h1 className="mb-2 text-sm text-left">Isi Diskusi</h1>
          <section className="border-[1px] border-[#D4D4D4] rounded-md">
            <TextField
              labelClassName="!text-sm text-left !font-normal"
              type="text"
              variant="md"
              control={control}
              name={'content'}
              placeholder="Mau diskusi apa hari ini?"
              className="h-[80px] !border-[0px] text-sm px-4 py-2"
              isTextArea={true}
              status={errors.content ? 'error' : undefined}
              message={errors.content?.message}
            />
            <section className="border-[1px] p-2 -mt-2 border-neutral-300 rounded-md flex flex-col justify-center items-center m-4 gap-2">
              {data?.data?.images && !isEdit ? (
                <div
                  className="w-full flex gap-2 flex-wrap min-h-[200px] justify-center"
                  onClick={() => setIsEdit(true)}
                >
                  {data?.data?.images.map((image: string, key: number) => (
                    <Image
                      key={key}
                      src={image}
                      alt="image"
                      width={0}
                      height={0}
                      sizes="100vw"
                      style={{
                        marginBottom: '10px',

                        maxWidth: '400px',
                        width: '45%',
                        height: 'auto',
                      }}
                    />
                  ))}
                </div>
              ) : (
                <UploadDragbleField
                  className="border-none min-h-[80px]"
                  name={'images'}
                  variant={'lg'}
                  control={control}
                  status={errors.images ? 'error' : undefined}
                />
              )}
            </section>
          </section>
          <p className="mt-2 mb-4 text-xs text-neutral-400">
            Maks. 250 karakter
          </p>
          <section className="grid mt-2 place-items-end">
            <Button
              disabled={!isValid}
              type="submit"
              className="relative z-10 flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold transition-colors duration-300 ease-in-out border-2 rounded-md border-version2-500 disabled:bg-neutral-300 bg-[#3EB449] text-neutral-100 hover:opacity-75"
            >
              <RiSendPlaneFill />
              <h1>{isLoading ? 'Sedang Mengirim' : 'Kirim'} </h1>
            </Button>
          </section>
        </form>
      </main>
    </section>
  );
};
