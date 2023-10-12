'use client';
import { z } from 'zod';
import { validationAddArticle } from '../../../config/validation/addarticle';
import { FC, ReactElement } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  TextField,
  UploadField,
} from '@kampus-gratis/components/atoms';
import { useRouter } from 'next/navigation';

export const AddArticleModule: FC = (): ReactElement => {
  const router = useRouter();
  type ValidationSchema = z.infer<typeof validationAddArticle>;
  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationAddArticle),
    mode: 'all',
    defaultValues: {
      title: '',
      blog_image: undefined,
      desc: '',
      penulis: '',
      tags: '',
    },
  });

  // const handleEditArticle = () => {
  //   router.push('/sekilas-ilmu/editarticle');
  // };

  return (
    <>
      <div className="flex justify-center place-items-center py-5">
        <div className="bg-white w-full h-full shadow-lg px-3 py-3">
          <div className="px-2 py-2">
            <form>
              <TextField
                name={'title'}
                control={control}
                label={'Judul Artikel'}
                type={'text'}
                variant="md"
                required
                placeholder={'Masukan judul artikel'}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
              />
              <div className="grid grid-cols-2 gap-5">
                <TextField
                  name={'tags'}
                  control={control}
                  label={'Tags'}
                  type={'text'}
                  variant="md"
                  required
                  placeholder={'ex : #tags1'}
                  className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                />
                <TextField
                  name={'penulis'}
                  control={control}
                  label={'Penulis'}
                  type={'text'}
                  variant="md"
                  required
                  placeholder={'Masukan Nama Penulis'}
                  className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                />
              </div>
              <UploadField
                variant="md"
                control={control}
                required
                name={'blog_image'}
                accepted=".jpg, .jpeg,"
                label={'Blog Image'}
              />
              <p>Desription</p>
              <div className="flex flex-row gap-5 place-items-center justify-end m-4">
                <Button
                  type="button"
                  className="border rounded-md text-primary-600 px-5 py-2 font-semibold"
                  // onClick={handleEditArticle}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="bg-primary-600 text-white px-5 py-2 font-semibold rounded-md"
                >
                  Unggah
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
