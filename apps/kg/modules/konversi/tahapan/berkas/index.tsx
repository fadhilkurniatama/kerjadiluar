import { FC, ReactElement } from 'react';
import { BiSave } from 'react-icons/bi';
import { BsArrowLeft } from 'react-icons/bs';
import { FaUpload } from 'react-icons/fa';

export const BerkasModule: FC = (): ReactElement => {
  return (
    <div className="w-full bg-neutral-50 h-full flex items-center justify-center">
      <div className="w-3/4 bg-neutral-100 rounded-lg p-[10px]">
        <div className="bg-primary-500 w-full rounded-t-2xl text-xl font-bold py-3 text-white text-center">
          Validasi Perguruan Tinggi Asal
        </div>
        <div className="bg-white p-5 w-full">
          <div className="flex flex-col gap-[30px]">
            <InputBerkas
              label="Transkrip Nilai Terakhir"
              id="transkrip-nilai"
              onChange={() => ''}
            />
            <InputBerkas
              label="Surat Pengunduran diri Universitas Asal"
              id="pengunduran-diri"
              onChange={() => ''}
            />
            <InputBerkas
              label="Surat Pernyataan Lulus PDDIKTI"
              id="pernyataan-lulus"
              onChange={() => ''}
            />
          </div>
          <div className="grid grid-cols-2 gap-4 mt-7">
            <div className="py-2 flex gap-2 border-primary-500 border-2 rounded-md text-primary-500 items-center justify-center">
              <BsArrowLeft />
              <span>Kembali</span>
            </div>
            <div className="py-2 border-2 border-transparent rounded-md text-white bg-primary-500 flex gap-2 justify-center items-center">
              <BiSave className="w-[24px] h-6" />
              <span>Simpan & Selanjutnya</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

type TInputBerkas = {
  label: string;
  id: string;
  onChange: (e: any) => void;
};

export const InputBerkas: FC<TInputBerkas> = ({
  label,
  id,
  onChange,
}): ReactElement => {
  return (
    <div className="flex justify-between  items-center">
      <label htmlFor="nilai-terakhir" className="text-sm font-bold">
        {label}
      </label>
      <div className="relative inline-block">
        <label htmlFor={id} className="cursor-pointer">
          <div className="flex items-center space-x-2 rounded-md px-5 border-primary-500 border-2  py-1">
            <FaUpload className="text-primary-500" />
            <span className="text-primary-500">Unggah</span>
          </div>
        </label>
        <input
          type="file"
          id={id}
          className="hidden"
          accept=".jpg, .jpeg, .png, .gif, .pdf" // Define accepted file types
          onChange={onChange}
        />
      </div>
    </div>
  );
};
