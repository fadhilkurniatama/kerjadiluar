import { useParams } from 'next/navigation';
import { FC, ReactElement } from 'react';
import { useUserById } from '../../../../hooks/user/getUserById/hook';
// import { useParams } from 'next/navigation';
// import { useUserById } from '../../../../hooks/user/getUserById/hook';

export const SelfInformation: FC = (): ReactElement => {
  const dummyOptionalText = '(optional)';
  const params = useParams();
  const { id } = params;
  const { data } = useUserById(id);
  const useDataById = data?.data?.user;
  console.log(useDataById);

  return (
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
              value={useDataById?.full_name}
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
              value={useDataById?.email}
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
              value={useDataById?.gender}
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
              value={useDataById?.phone_number}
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
              <span className="text-gray-500-500">{dummyOptionalText}</span>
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
              <span className="text-gray-500">{dummyOptionalText}</span>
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
              <span className="text-gray-500">{dummyOptionalText}</span>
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
              Semester<span className="text-gray-500">{dummyOptionalText}</span>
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
  );
};
