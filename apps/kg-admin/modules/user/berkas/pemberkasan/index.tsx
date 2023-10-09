import { FC, ReactElement } from 'react';

export const Filing: FC = (): ReactElement => {
  return (
    <>
      <div className="bg-white w-full h-full shadow-lg">
        <div className="flex flex-col gap-10 px-3 py-3">
          <div className="grid grid-cols-2 gap-10">
            <div>
              <p className="font-semibold">
                Kartu Tanda Penduduk (KTP)
                <span className="text-warning-500">*</span>
              </p>
              <input
                type="file"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Name Lengkap<span className="text-warning-500">*</span>
              </p>
              <input
                type="file"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Name Lengkap<span className="text-warning-500">*</span>
              </p>
              <input
                type="file"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Name Lengkap<span className="text-warning-500">*</span>
              </p>
              <input
                type="file"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Name Lengkap<span className="text-warning-500">*</span>
              </p>
              <input
                type="file"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                disabled
              />
            </div>
            <div>
              <p className="font-semibold">
                Name Lengkap<span className="text-warning-500">*</span>
              </p>
              <input
                type="file"
                name=""
                id=""
                className="w-full py-2 px-2 border-2 rounded"
                disabled
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
