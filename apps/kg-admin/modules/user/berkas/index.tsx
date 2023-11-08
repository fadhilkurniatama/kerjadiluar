import { FC, ReactElement } from 'react';
import { IcRightArrow } from '../assets/ic-arrowright';

export const LihatBerkasModule: FC = (): ReactElement => {
  return (
    <>
      <div className="flex flex-col justify-center place-items-center py-5 gap-10">
        <div className="flex space-x-5 place-items-center w-full bg-primary-500 px-5 rounded py-2 text-white">
          <IcRightArrow />
          <p>Informasi Diri</p>
        </div>
        <div className="bg-white w-full h-full shadow-lg">
          <div className="flex flex-col gap-10 px-3 py-3">
            <div className="grid grid-cols-2 gap-10">
              <div>
                <p className="font-semibold">
                  Nama lengkap <span className="text-warning-500">*</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'test'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Alamat Email<span className="text-warning-500">*</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'test'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Jenis Kelamin<span className="text-warning-500">*</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'test'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Nomor Handphone<span className="text-warning-500">*</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'test'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Tempat Lahir<span className="text-warning-500">*</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'Medan, Sumatra Utara'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Tanggal Lahir<span className="text-warning-500">*</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'10/11/2002'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Alamat Lengkap<span className="text-warning-500">*</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'Negara Depok Sebelah Matahari'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Pendidikan Terakhir<span className="text-warning-500">*</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'SMA/Sederajat'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  NIM atau NPM
                  <span className="text-gray-500-500">test</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'10120120'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Universitas Asal
                  <span className="text-gray-500">test</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'Universitas Gunadarma'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Program Lengkap
                  <span className="text-gray-500">test</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'iManuel Cio'}
                  disabled
                />
              </div>
              <div>
                <p className="font-semibold">
                  Semester<span className="text-gray-500">test</span>
                </p>
                <input
                  type="text"
                  name=""
                  id=""
                  className="w-full py-2 px-2 border-2 rounded"
                  value={'8'}
                  disabled
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex space-x-5 place-items-center w-full bg-primary-500 px-5 rounded py-2 text-white">
          <IcRightArrow />
          <p>Informasi Pekerjaan</p>
        </div>
        <div className="flex space-x-5 place-items-center w-full bg-primary-500 px-5 rounded py-2 text-white">
          <IcRightArrow />
          <p>Informasi Pekerjaan</p>
        </div>
      </div>
    </>
  );
};
