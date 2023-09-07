'use client';
import Button from '@/components/button/Button';
import InputJPG from '@/components/input/jpg/InputJPG';
import InputText from '@/components/input/text/InputText';
import TextEditor from '@/components/texteditor/TextEditor';
import BaseLayout from '@/modules/base/BaseLayout';
import { useFormik } from 'formik';

type MyFormik = {
  id: string;
  title: string;
  content: string;
  thumbnail: string;
  slug: string;
  author_id: string;
  category_id: string;
  updated_at: string;
  created_at: string;
};

export default function TambahArtikelPage() {
  const formik = useFormik<MyFormik>({
    initialValues: {
      id: '',
      title: '',
      content: '',
      thumbnail: '',
      slug: '',
      author_id: '',
      category_id: '',
      updated_at: '',
      created_at: '',
    },
    onSubmit: () => {
      console.log('submit form');
    },
  });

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
