'use client';
import { z } from 'zod';
import { validationAddArticle } from '../../../config/validation/addarticle';
import { FC, ReactElement, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  TextField,
  UploadField,
} from '@kampus-gratis/components/atoms';
import { useRouter } from 'next/navigation';
import FroalaEditor from 'react-froala-wysiwyg';
import 'froala-editor/js/froala_editor.pkgd.min.js';
import 'froala-editor/css/froala_editor.pkgd.min.css';

export const AddArticleModule: FC = (): ReactElement => {
  const [Model, setModel] = useState('');

  const editorRef = useRef(null);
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

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData();

    formData.append('title', data.title);
    formData.append('desc', data.desc);
    formData.append('penulis', data.penulis);
    formData.append('tags', data.tags);
    formData.append('blog_image', data.blog_image[0]);
  });

  const exampleHandleText = () => {
    console.log(Model);
  };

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
                  message={errors.penulis?.message}
                  status={errors.penulis ? 'error' : 'none'}
                />
              </div>
              <UploadField
                variant="md"
                control={control}
                required
                name={'blog_image'}
                accepted=".jpg, .jpeg,"
                label={'Blog Image'}
                message={errors.blog_image?.message?.toString()}
                status={errors.blog_image ? 'error' : 'none'}
              />
              <p>Desription</p>
              <div id="editor">
                <FroalaEditor
                  config={{
                    placeholderText: 'Masukkan isi artikel',
                    charCounterCount: false,
                  }}
                  tag="textarea"
                  model={Model}
                  onModelChange={(e: string) => setModel(e)}
                />
              </div>
              <div></div>
              <div className="flex flex-row gap-5 place-items-center justify-end m-4">
                <button type="button" onClick={onSubmit}>
                  test
                </button>
                <Button
                  type="button"
                  className="border rounded-md text-primary-600 px-5 py-2 font-semibold"
                  // onClick={handleEditArticle}
                  // onClick={onSubmit}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="bg-primary-600 text-white px-5 py-2 font-semibold rounded-md"
                  // onClick={onSubmit}
                  // disabled={!isValid}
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
