import { FC, ReactElement } from 'react';

export const JobInformation: FC = (): ReactElement => {
  return (
    <>
      <div className="bg-white w-full h-full shadow-lg">
        <div className="flex flex-col gap-10 px-3 py-3">
          <div className="grid grid-cols-3 gap-10">
            <div>
              <p className="font-semibold">
                Name Ayah<span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'Saitama'}
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Pekerjaan Ayah<span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'Petarung MMA'}
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Penghasilan Ayah<span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'Rp40.000.000,00'}
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Name Ibu<span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'Rias Grimory'}
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Pekerjaan Ibu<span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'Dosen Nuklir'}
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Penghasilan Ibu<span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'Rp50.000.00,00'}
                disabled
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10">
            <div>
              <p className="font-semibold">
                Pekerjaan Pribadi<span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'Copy Writer'}
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Penghasilan Pribadi<span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'<Rp50.000.00,00'}
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Tinggal Dengan<span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'Anime'}
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Biaya Kuliah Ditanggung Oleh
                <span className="text-warning-500">*</span>
              </p>
              <input
                type="text"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                value={'Orang lain'}
                disabled
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
