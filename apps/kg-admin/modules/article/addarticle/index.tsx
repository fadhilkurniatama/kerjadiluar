'use client';
import { z } from 'zod';
import { validationArticle } from '../../../config/validation/article';
import { FC, ReactElement, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  SelectField,
  TextField,
  UploadField,
} from '@kampus-gratis/components/atoms';
import { useRouter } from 'next/navigation';
import FroalaEditor from 'react-froala-wysiwyg';
import 'froala-editor/js/froala_editor.pkgd.min.js';
import 'froala-editor/css/froala_style.min.css';
import 'froala-editor/css/froala_editor.pkgd.min.css';
import { useCreateDiscussion } from '../../../hooks/article/addarticle/hooks';
import { useQueryClient } from '@tanstack/react-query';
import FroalaEditorView from 'react-froala-wysiwyg/FroalaEditorView';
import InputBadge from '../../../components/badge';

export const AddArticleModule: FC = (): ReactElement => {
  const { mutate, isLoading } = useCreateDiscussion();
  const queryClient = useQueryClient();
  type ValidationSchema = z.infer<typeof validationArticle>;
  const [editorValue, setEditorValue] = useState('');
  console.log(editorValue);

  const router = useRouter();
  const optionCategory = [
    {
      value: 'UMUM',
      label: 'Umum',
    },
    {
      value: 'TEACHER',
      label: 'Teacher',
    },
    {
      value: 'SECRET',
      label: 'Secret',
    },
  ];

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationArticle),
    mode: 'all',
    defaultValues: {
      blog_image: undefined,
      title: '',
      tags: '',
      category: '',
      content: '',
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    const formData = new FormData();

    formData.append('title', data.title);
    formData.append('blog_image', data.blog_image);
    formData.append('tags', data.tags);
    formData.append('penulis', data.category);
    formData.append('content', editorValue);
    try {
      mutate(formData, {
        onSuccess: () => {
          console.log(formData);
          queryClient.invalidateQueries(['Create-Article']);
          console.log('Berhasil Mengunggah');
          // setOptionOpen(false);
          router.back();
          reset();
        },
      });
    } catch (err) {
      console.log('Gagal Mengunggah');
    }
  });

  const handleCancelAddArticle = () => {
    router.back();
  };
  return (
    <>
      <div className="flex justify-center place-items-center py-5">
        <div className="bg-white w-full h-full shadow-lg px-3 py-3">
          <div className="px-2 py-2">
            <form onSubmit={onSubmit}>
              <TextField
                name={'title'}
                control={control}
                label={'Judul Artikel'}
                type={'text'}
                variant="md"
                required
                placeholder={'Masukan judul artikel'}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                message={errors.title?.message}
                status={errors.title ? 'error' : 'none'}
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
                  message={errors.tags?.message}
                  status={errors.tags ? 'error' : 'none'}
                  value="test"
                />
                {/* <InputBadge>Test</InputBadge> */}
                {/* <Badges
                  badges={['#tags1', '#tags2', '#tags3']}
                  inputValue={''}
                  handleAddBadge={() => {}}
                  handleRemoveBadge={() => {}}
                  handleInputChange={() => {}}
                  setBadges={() => {}}

                /> */}
                <SelectField
                  variant="md"
                  control={control}
                  options={optionCategory}
                  name={'category'}
                  label={'Kategori'}
                  required
                  placeholder="Pilih Kategori"
                  styletext="!text-black text-[10px]"
                />
              </div>
              <UploadField
                variant="md"
                control={control}
                required
                name={'blog_image'}
                accepted=".png, .jpg, .jpeg,"
                label={'Blog Image'}
                message={errors.blog_image?.message?.toString()}
                status={errors.blog_image ? 'error' : 'none'}
              />
              <p className="font-bold">
                Desription <span className="text-warning-700">*</span>
              </p>
              <FroalaEditor
                config={{
                  placeholderText: 'Masukkan isi artikel',
                  charCounterCount: false,
                  heightMin: 200,
                  control: {
                    name: 'content',
                  },
                }}
                tag="textarea"
                model={editorValue}
                onModelChange={(e: any) => setEditorValue(e)}
              />
              <div className="hidden">
                <FroalaEditorView
                  model={editorValue}
                  onModelChange={(e: string) => setEditorValue(e)}
                />
              </div>
              {/* {errors?.content && <p>{errors?.content?.message}</p>} */}
              <div className="flex flex-row gap-5 place-items-center justify-end m-4">
                <Button
                  type="button"
                  className="border rounded-md text-primary-600 px-5 py-2 font-semibold"
                  onClick={handleCancelAddArticle}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="bg-primary-600 text-white px-5 py-2 font-semibold rounded-md"
                  onClick={onSubmit}
                  disabled={!isValid}
                >
                  <h1>{isLoading ? 'Sedang Mengunggah' : 'Unggah'}</h1>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
