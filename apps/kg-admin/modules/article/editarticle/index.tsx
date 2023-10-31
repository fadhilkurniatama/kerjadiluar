'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { validationArticle } from '../../../config/validation/article';
import { FC, Fragment, ReactElement, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Button,
  SelectField,
  TextField,
  UploadField,
} from '@kampus-gratis/components/atoms';
import dynamic from 'next/dynamic';
// import FroalaEditorView from 'react-froala-wysiwyg/FroalaEditorView';
const FroalaEditorView = dynamic(
  () => import('react-froala-wysiwyg/FroalaEditorView'),
  {
    ssr: false,
  }
);
const FroalaEditor = dynamic(() => import('react-froala-wysiwyg'), {
  ssr: false,
});
import { usePopUpEditArticle } from '../../../hooks/article/editarticle/hooks';
import { useRouter } from 'next/navigation';
import 'froala-editor/js/froala_editor.pkgd.min.js';
import 'froala-editor/css/froala_style.min.css';
import 'froala-editor/css/froala_editor.pkgd.min.css';

export const EditArticleModule: FC = (): ReactElement => {
  type ValidationSchema = z.infer<typeof validationArticle>;
  const { getEditStatus, setEditStatus } = usePopUpEditArticle();
  const [editorValue, setEditorValue] = useState('');
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationArticle),
    mode: 'all',
    defaultValues: {
      thumbnail: undefined,
      title: '',
      tags: '',
      category_id: '',
      content: '',
    },
  });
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
  const handleCancelEditArticle = () => {
    router.back();
  };
  return (
    <Fragment>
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
                message={errors.title?.message as string}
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
                  message={errors.tags?.message as string}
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
                  name={'category_id'}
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
                name={'thumbnail'}
                accepted=".png, .jpg, .jpeg,"
                label={'Blog Image'}
                message={errors.thumbnail?.message?.toString()}
                status={errors.thumbnail ? 'error' : 'none'}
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
                onModelChange={(e: string) => setEditorValue(e)}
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
                  onClick={handleCancelEditArticle}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="bg-primary-600 text-white px-5 py-2 font-semibold rounded-md"
                  disabled={!isValid}
                >
                  Unggah
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Fragment>
  );
};
