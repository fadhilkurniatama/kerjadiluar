'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { validationEditArticle } from '../../../config/validation/article';
import { FC, Fragment, ReactElement, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import 'froala-editor/js/froala_editor.pkgd.min.js';
import 'froala-editor/css/froala_style.min.css';
import 'froala-editor/css/froala_editor.pkgd.min.css';
import { PopupModal } from '../../../components/popup';
import Checklist from '../../../public/assets/ic-checklist.svg';
import {
  Button,
  SelectField,
  TextField,
  UploadField,
} from '@kampus-gratis/components/atoms';
import dynamic from 'next/dynamic';
// import FroalaEditorView from 'react-froala-wysiwyg/FroalaEditorView';

const FroalaEditor = dynamic(() => import('react-froala-wysiwyg'), {
  ssr: false,
});
import {
  useGetArticleBySlug,
  usePopUpEditArticle,
} from '../../../hooks/article/editarticle/hooks';
import { useParams, useRouter } from 'next/navigation';
import 'froala-editor/js/froala_editor.pkgd.min.js';
import 'froala-editor/css/froala_style.min.css';
import 'froala-editor/css/froala_editor.pkgd.min.css';
import { useCategories } from '../../../hooks/article/categories/hook';
import InputBadge from '../../../components/badge';

export const EditArticleModule: FC = (): ReactElement => {
  type TCategories = {
    id: string;
    name: string;
  };
  type ValidationSchema = z.infer<typeof validationEditArticle>;
  const { data: categories } = useCategories();
  const getNameCategories = categories?.data.map((item: TCategories) => {
    return {
      value: item.id,
      label: item.name,
    };
  });
  // console.log(getNameCategories);
  const { getEditStatus, setEditStatus } = usePopUpEditArticle();
  const [fullSize, setFullSize] = useState<boolean>(false);
  const [filePreview, setFilePreview] = useState<boolean>(true);
  const router = useRouter();
  const params = useParams();
  const { slug } = params;

  const { data } = useGetArticleBySlug(slug);
  const useArticle = data?.data;
  console.log(useArticle);
  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationEditArticle),
    mode: 'all',
    defaultValues: {
      title: '',
      tags: '',
      category_id: '',
      thumbnail: undefined,
      content: '',
    },
  });

  useEffect(() => {
    if (useArticle) {
      console.log(useArticle);

      const defaultValues = {
        title: useArticle?.title ?? '',
        tags: useArticle?.tags[0] ?? '',
        category_id: useArticle?.category ?? '',
        thumbnail: useArticle?.thumbnail[0] || undefined,
        content: useArticle?.content || '',
      };
      reset(defaultValues);
    }
  }, [useArticle, reset]);
  const onSubmit = handleSubmit(async (data) => {
    console.log(data);

    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('tags', data.tags);
    formData.append('category_id', data.category_id);
    formData.append('thumbnail', data.thumbnail);
    formData.append('content', data.content);
  });
  const handleCancelEditArticle = () => {
    router.back();
  };
  const handleFullSize = () => {
    setFullSize(!fullSize);
  };

  const handleRemoveFile = () => {
    setFilePreview(false);
  };

  return (
    <Fragment>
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
                placeholder={useArticle?.title}
                className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                message={errors.title?.message as string}
                status={errors.title ? 'error' : 'none'}
              />
              <div className="grid grid-cols-2 gap-5">
                <InputBadge
                  label="Tags"
                  control={control}
                  name={'tags'}
                  required
                  placeholder={'ex : #tags1'}
                  className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                  status={errors.tags ? 'error' : 'none'}
                  message={errors.tags?.message?.toString()}
                  defaultValue={useArticle?.tags}
                />

                <SelectField
                  variant="md"
                  control={control}
                  options={getNameCategories || []}
                  name={'category_id'}
                  label={'Kategori'}
                  required
                  defaultValue={useArticle?.category}
                  styletext="!text-black text-[10px]"
                  error={errors.category_id?.message}
                />
              </div>

              {filePreview ? (
                <div className="relative pt-5">
                  <p className="absolute text-white top-7 left-1 bg-slate-500 px-2 py-1 rounded">
                    Thumbnail
                  </p>
                  <button
                    onClick={handleFullSize}
                    className="absolute top-7 right-2 bg-red-500 px-2 py-1 rounded text-white"
                  >
                    {!fullSize ? 'Lihat' : 'Tutup'}
                  </button>
                  <button
                    onClick={handleRemoveFile}
                    className="absolute top-7 right-20 bg-red-500 px-2 py-1 rounded text-white"
                  >
                    Hapus
                  </button>

                  <img
                    src={useArticle?.thumbnail}
                    alt="thumbnail"
                    className={`rounded-md w-full ${
                      fullSize ? `h-[100%]` : `h-[150px]`
                    }`}
                  />
                </div>
              ) : (
                <UploadField
                  // onChange={handleFIleChange}
                  variant="md"
                  control={control}
                  required
                  name={'thumbnail'}
                  accepted=".png, .jpg, .jpeg,"
                  label={'Blog Image'}
                  message={errors.thumbnail?.message?.toString()}
                  status={errors.thumbnail ? 'error' : 'none'}
                  // defaultValue={useArticle?.thumbnail}
                />
              )}

              <p className="font-bold">
                Desription <span className="text-warning-700">*</span>
              </p>
              <Controller
                name={'content'}
                control={control}
                render={({ field }) => (
                  <FroalaEditor
                    model={field.value}
                    onModelChange={field.onChange}
                    config={{
                      placeholderText: 'Masukkan isi artikel',
                      charCounterCount: false,
                      heightMin: 200,
                    }}
                  />
                )}
              />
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
                  onClick={onSubmit}
                  disabled={!isValid}
                >
                  Edit Article
                  {/* <h1>{isLoading ? 'Sedang Mengunggah' : 'Unggah'}</h1> */}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <PopupModal
        icon={Checklist}
        lookup={getEditStatus}
        image={Checklist as string}
        popupTitle={'Sukes Mengedit Artikel'}
        className={''}
      >
        <div className="flex items-center justify-center w-full gap-10">
          <Button
            type="button"
            className={
              'text-white hover:bg-primary-600 transition-colors ease-in-out duration-300 py-3 w-72 bg-primary-500 font-bold border-2 border-primary-500 rounded-md'
            }
            onClick={() => {
              setEditStatus(false);
            }}
          >
            Tutup
          </Button>
        </div>
      </PopupModal>
    </Fragment>
  );
};
