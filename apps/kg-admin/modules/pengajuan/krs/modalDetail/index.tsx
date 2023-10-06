import React, { useState } from 'react';
import { Modal } from '../../../../../../libs/components/molecules/src/modal/index';
import { ReusableTable } from '../../../../components/reusable-table/reusable-table';
import FakeDummyData from './MOCK_DATA.json';
import { Button } from '../../../../../../libs/components/atoms/src/button/index';

export const ModalDetailKRS = () => {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const columns = [
    { header: 'No', className: 'w-[20px] h-10 border-b rounded-s-md' },
    {
      header: 'Kode Matkul',
      hasSorting: true,
      className: 'text-center border-b',
      sort_by: 'nik',
    },
    {
      header: 'Nama Mata Kuliah',
      hasSorting: true,
      sort_by: 'name',
      className: 'border-b',
    },
    {
      header: 'Dosen',
      hasSorting: true,
      sort_by: 'created_at',
      className: 'border-b',
    },
    { header: 'Semester', className: 'border-b' },
    { header: 'SKS', className: 'border-b rounded-r-md' },
  ];
  const data = FakeDummyData;

  return (
    <div className="flex flex-col items-center justify-center pb-4 px-4 min-w-[800px]">
      <div className="w-full font-bold pb-3">
        <div className="flex gap-2 pb-2">
          <p>Pengajuan KRS</p>
          <p>Mahasiswa 1</p>
        </div>
        <p>Sistem Informasi</p>
      </div>
      <div className="w-full">
        <ReusableTable
          classBody="w-full"
          classHead="bg-[#fff] border-b border-solid"
          columns={columns}
          className="rounded-md w-full"
        >
          {data?.map((data, index) => {
            return (
              <tr key={index} className="border-b">
                <td className="text-center">
                  <div className="flex justify-center items-center py-1">
                    {index + 1}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1">
                    {data.kode_matkul}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1">
                    {data.nama_matkul}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.dosen}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1">
                    {data.semester}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1">
                    {data.sks}
                  </div>
                </td>
              </tr>
            );
          })}
        </ReusableTable>
      </div>
      <div className="flex gap-10 pt-5 w-full justify-end">
        <Button
          type="button"
          className="py-2.5 px-5 min-w-[122px] text-sm font-bold transition-colors ease-in-out relative z-10 rounded-md duration-300  flex items-center justify-center gap-2 bg-green-500 text-white hover:border-version2-300 hover:bg-green-600 "
          //   onClick={() => {
          //     setOptionOpen(false);
          //   }}
        >
          Setujui
        </Button>
        <Button
          type="button"
          className="py-2.5 px-10  min-w-[122px] text-sm font-bold transition-colors ease-in-out relative z-10 rounded-md duration-300  flex items-center justify-center gap-2 bg-red-500 text-white hover:border-version2-300 hover:bg-red-600 "
          //   onClick={() => {
          //     setOptionOpen(false);
          //   }}
        >
          Tolak
        </Button>
      </div>
    </div>
  );
};
