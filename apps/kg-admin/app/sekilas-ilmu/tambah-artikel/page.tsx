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
                <label htmlFor="judul-artikel">Judul Artikel</label>
                <input
                  type="text"
                  id="judul-artikel"
                  className="w-full pl-2 border-2 border-[#e5e5e5] py-2 rounded-md"
                  placeholder="Masukkan Judul Artikel"
                />
                <div className="flex justify-evenly w-full pt-4 space-x-4">
                  <div className="inline-block w-full">
                    <InputText
                      placeholder="ex : #tags1"
                      id="tags"
                      title="Tags"
                    />
                  </div>
                  <div className="inline-block w-full">
                    <InputText
                      placeholder="Masukkan judul artikel"
                      title="Penulis"
                      id="tags"
                    />
                  </div>
                </div>
                <div className="rounded-lg">
                  <InputJPG id="img" title="Blog Image" htmlfor="tags" />
                </div>
                <div className="flex justify-end pt-3 gap-2">
                  <Button
                    plus={false}
                    title="Batal"
                    buttonStyle="bg-transparent border border-primary-base rounded-lg px-3 py-2 text-primary-base"
                  />
                  <Button
                    plus={false}
                    title="Unggah"
                    buttonStyle="bg-primary-base rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </BaseLayout>
  );
}
