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
import {
  isModalOpen,
  selectedCommentId,
  selectedPostId,
  selectedReplyId,
} from '../../store';
import Image from 'next/image';
import {
  useUpdateDiscussion,
  useGetCommentById,
  useUpdateComment,
  useUpdateReply,
} from '../../../../hooks/ruang-diskusi/hooks';
import { useQueryClient } from '@tanstack/react-query';
// import { TPostEditProps } from './type';
import { TCommentResponse } from '../../../../types/ruang-diskusi';
import { TPostEditCommentProps } from './types';

export const PostEditCommentModal: FC<TPostEditCommentProps> = ({
  type,
}): ReactElement => {
  const getSelectedPostId = useRecoilValue(selectedPostId);
  const getSelectedCommentId = useRecoilValue(selectedCommentId);
  const getSelectedReplyId = useRecoilValue(selectedReplyId);

  const queryClient = useQueryClient();

  type ValidationSchema = z.infer<typeof validationSchema>;

  const { data } = useGetCommentById(getSelectedPostId as string);
  const discussionData = data?.data;
  //   console.log('discuss', getSelectedPostId);
  //   console.log('comment', getSelectedCommentId);
  //   console.log('reply', getSelectedReplyId);

  const selectedCommentData = discussionData?.discussion_comments.find(
    (comment: TCommentResponse) => comment.id === getSelectedCommentId
  );
  const selectedReplyData = selectedCommentData?.comment_replies.find(
    (comment: TCommentResponse) => comment.id === getSelectedReplyId
  );

  //   const selectedReplyData = discussionData?.discussion_comments
  //     .find((comment: TCommentResponse) => comment.id === getSelectedCommentId)
  //     .find((comment: TCommentResponse) => comment.id === getSelectedReplyId);

  //   console.log(selectedCommentData);
  //   console.log(selectedReplyData);
  //   const selectedReplyData = discussionData?.discussion_comments

  const MAX_FILE_SIZE = 3 * 1024 * 1024;
  const ACCEPTED_MEDIA_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'video/mp4',
    undefined,
  ];

  const { mutate, isLoading } = useUpdateComment(getSelectedCommentId);
  const { mutate: mutateReply, isLoading: isLoadingReply } =
    useUpdateReply(getSelectedReplyId);

  const [isEdit, setIsEdit] = useState(false);
  const setOptionOpen = useSetRecoilState(isModalOpen);

  const validationSchema = z.object({
    content: z.string().max(1000, { message: 'Isi diskusi melebihi batas' }),
    image: z
      .any()
      .nullable()
      .refine((files) => {
        if (files === null || files === undefined) {
          return true;
        }
        if (files.size > MAX_FILE_SIZE) {
          throw new Error('Ukuran maksimum adalah 3mb.');
        }
        if (!ACCEPTED_MEDIA_TYPES.includes(files.type)) {
          throw new Error('Hanya menerima .jpg, .jpeg, .png, .webp, dan .mp4.');
        }
        return true;
      }),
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
      content:
        type === 'comment'
          ? selectedCommentData?.content
          : selectedReplyData?.content,
      image:
        type === 'comment'
          ? selectedCommentData?.image
          : selectedReplyData?.image,
    },
  });
  //   console.log(selectedCommentData?.image);
  //   console.log(errors);

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
    try {
      type === 'comment'
        ? mutate(data, {
            onSuccess: () => {
              queryClient.invalidateQueries(['comment-get-by-id']);
              setOptionOpen(false);
              reset(data);
              console.log(data);
            },
          })
        : mutateReply(data, {
            onSuccess: () => {
              queryClient.invalidateQueries(['comment-get-by-id']);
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
        <h1 className="text-lg font-bold text-neutral-900">Edit Komentar</h1>
        <RxCross1
          className="absolute right-0 text-xl cursor-pointer text-neutral-400"
          onClick={() => {
            setOptionOpen(false);
          }}
        />
      </header>
      <main className="px-4 py-8">
        <form onSubmit={onSubmit}>
          <h1 className="mb-2 text-sm text-left">Isi Komentar</h1>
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
              {type === 'comment' ? (
                selectedCommentData?.image
              ) : selectedReplyData?.image && !isEdit ? (
                <div
                  className="w-full flex gap-2 flex-wrap min-h-[200px] justify-center"
                  onClick={() => setIsEdit(true)}
                >
                  <Image
                    src={
                      type === 'comment'
                        ? selectedCommentData?.image
                        : selectedReplyData?.image
                    }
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
                </div>
              ) : (
                <UploadDragbleField
                  className="border-none min-h-[80px]"
                  name={'image'}
                  variant={'lg'}
                  control={control}
                  status={errors.image ? 'error' : undefined}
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
