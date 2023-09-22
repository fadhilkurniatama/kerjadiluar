'use client';
import InputJPG from '@/components/input/jpg/InputJPG';
import InputText from '@/components/input/text/InputText';
import TextEditor from '@/components/texteditor/TextEditor';
import BaseLayout from '@/modules/base/BaseLayout';
import { TFormAddArticle } from '@/types';
import { useFormik } from 'formik';

export default function TambahArtikelPage() {
  const formik = useFormik<TFormAddArticle>({
    initialValues: {
      title: '',
      content: '',
      thumbnail: '',
      category_id: '',
      tags: '',
    },
    onSubmit: () => {
      console.log('submit form');
    },
  });

  const handleFormAddArticle = (event: any) => {
    formik.setFieldValue(event?.target.title, event.target.values);
    console.log(formik.values.title);
  };

  return (
    <BaseLayout>
      <div className="absolute right-0 w-[calc(100%-300px)] top-[15%] ml-10">
        <div className="w-max-full mt-5 mb-16 pr-10">
          <div className="flex justify-between mb-10">
            <p className="flex justify-center place-items-center font-semibold">
              Sekilas Ilmu
            </p>
          </div>
          <form>
            <div className="bg-white rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-3">
              <div className="inline-block w-full">
                <div className="w-full border-[#e5e5e5] py-2 rounded-md">
                  <InputText
                    placeholder="Masukkan Judul Artikel"
                    id="title"
                    title="Judul Artikel"
                    name="title"
                    onChange={handleFormAddArticle}
                  />
                </div>
                <div className="flex justify-evenly w-full pt-4 space-x-4">
                  <div className="inline-block w-full">
                    <InputText
                      placeholder="ex : #tags"
                      id="tags"
                      title="tags"
                      name="tags"
                      onChange={handleFormAddArticle}
                    />
                  </div>
                  <div className="inline-block w-full">
                    <InputText
                      placeholder="Masukkan judul artikel"
                      title="Penulis"
                      id="penulis"
                      name="penulis"
                      onChange={handleFormAddArticle}
                    />
                  </div>
                </div>
                <div className="rounded-lg">
                  <InputJPG id="img" title="Blog Image" htmlfor="tags" />
                </div>
                <div>
                  <TextEditor />
                </div>
                <div className="flex justify-end pt-3 space-x-5">
                  <button className="border px-4 rounded py-2">Batal</button>
                  <button
                    className="bg-primary-base rounded px-4 py-2"
                    style={{ color: 'white' }}
                  >
                    Unggah
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </BaseLayout>
  );
}
