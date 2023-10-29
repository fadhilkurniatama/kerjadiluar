import React from 'react';
import { ReusableTable } from '../../../components/reusable-table/reusable-table';
import FakeDummyData from './Anjay.json';
import { useParams } from 'next/navigation';
import Searchbar from '../../../components/searchbar/Searchbar';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
export const DetailNilaiModule = () => {
  const { nameMhs, idMhs, nameMatkul, idMatkul } = useParams();
  const Name: string = (nameMhs as string).replace(/[/%20]/g, ' ');
  const items = [
    {
      name: 'Nilai & Sertifikat',
      link: '/sertifikat-nilai/nilai',
    },
    {
      name: Name,
      link: `/sertifikat-nilai/nilai/detail-nilai/${nameMhs}/${idMhs}`,
    },
    {
      name: nameMatkul,
      link: `/sertifikat-nilai/nilai/detail-nilai/${nameMhs}/${idMhs}/${nameMatkul}/${idMatkul}`,
    },
  ];
  const columns = [
    {
      header: 'No',
      className:
        'w-[20px]  text-[16px] text-neutral-500 font-semibold h-10 border-b-2 rounded-t-sm',
    },
    {
      header: 'Pertemuan',
      className:
        'text-center text-neutral-500 border-b-2 text-[16px] font-semibold',
      sort_by: 'nik',
    },
    {
      header: 'Nilai Penugasan',
      sort_by: 'name',
      className: 'border-b-2 text-neutral-500 text-[16px] font-semibold',
    },
    {
      header: 'Nilai Quiz',
      sort_by: 'created_at',
      className: 'border-b-2 text-neutral-500 text-[16px] font-semibold',
    },
    {
      header: 'Nilai Modul',
      className: 'border-b-2 text-neutral-500 text-[16px] font-semibold',
    },
    {
      header: 'Nilai Pertemuan',
      className:
        'border-b-2 text-neutral-500 text-[16px] font-semibold rounded-t-sm',
    },
  ];
  const data = FakeDummyData;
  return (
    <>
      <div className="flex flex-col gap-5 h-full">
        <div className="flex justify-between items-center">
          <BreadCrumb style={{ paddingLeft: '0 !important' }} items={items} />
          <div className="flex justify-center items-center gap-1">
            <Searchbar placeholder="Cari Mahasiswa" />
          </div>
        </div>
        <div className="w-full bg-white p-2">
          <ReusableTable
            classBody="w-full"
            classHead="bg-[#fff] border-b border-solid"
            columns={columns}
            className="rounded-md border-5 w-full"
          >
            {data?.map((data: any, index: any) => {
              return (
                <tr key={index} className="border-b">
                  <td className="text-center">
                    <div className="flex text-neutral-500 justify-center text-[16px] font-semibold items-center py-1">
                      {index + 1}
                    </div>
                  </td>
                  <td>
                    <div className="flex text-neutral-500 justify-center text-[16px] font-semibold items-center py-1">
                      {data.pertemuan}
                    </div>
                  </td>
                  <td>
                    <div className="flex text-neutral-500 text-[16px] font-semibold justify-center items-center py-1">
                      {data.nilai_penugasan}
                    </div>
                  </td>
                  <td>
                    <div className="flex text-neutral-500 justify-center text-[16px] font-semibold items-center py-1">
                      {/* {formatTime(data.created_at).formatedDate} */}
                      {data.nilai_quiz}
                    </div>
                  </td>
                  <td>
                    <div className="flex text-neutral-500 text-[16px] font-semibold justify-center items-center py-1">
                      {data.nilai_modul}
                    </div>
                  </td>
                  <td>
                    <div className="flex text-neutral-500 text-[16px] font-semibold justify-center items-center py-1">
                      {data.nilai_pertemuan}
                    </div>
                  </td>
                </tr>
              );
            })}
            <tr>
              <td colSpan={2}>
                <div className="flex text-neutral-500 text-[16px] font-semibold justify-center items-center py-1">
                  Nilai Akhir
                </div>
              </td>
              <td>
                <div className="flex text-neutral-500 text-[16px] font-semibold justify-center items-center py-1">
                  50
                </div>
              </td>
              <td>
                <div className="flex text-neutral-500 text-[16px] font-semibold justify-center items-center py-1">
                  70
                </div>
              </td>
              <td>
                <div className="flex text-neutral-500 text-[16px] font-semibold justify-center items-center py-1">
                  80
                </div>
              </td>
              <td>
                <div className="flex text-neutral-500 text-[16px] font-semibold justify-center items-center py-1">
                  60
                </div>
              </td>
            </tr>
          </ReusableTable>
        </div>
      </div>
    </>
  );
};
