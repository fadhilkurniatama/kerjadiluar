import React from 'react';
import { ReusableTable } from '../../../components/reusable-table/reusable-table';
import FakeDummyData from './Anjay.json';
import Searchbar from '../../../components/searchbar/Searchbar';
import Button from '../../../components/button/Button';
import { BsPlus } from 'react-icons/bs';
import { BsPencilFill } from 'react-icons/bs';
import { useParams } from 'next/navigation';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
export const DetailMahasiswaModule = () => {
  const { nameMhs, idMhs } = useParams();
  const Name = nameMhs.replace(/[/%20]/g, ' ');
  const items = [
    {
      name: 'Rencana Studi',
      link: '/sertifikat-nilai/nilai',
    },
    {
      name: Name,
      link: `/sertifikat-nilai/nilai/detail-nilai/${nameMhs}/${idMhs}`,
    },
  ];
  const columns = [
    {
      header: 'No',
      className:
        'w-[20px]  text-[16px] text-neutral-500 font-semibold h-10 border-b-2 rounded-t-sm',
    },
    {
      header: 'Mata Kuliah',
      className:
        'text-center text-neutral-500 border-b-2 text-[16px] font-semibold',
      sort_by: 'nik',
    },
    {
      header: 'Nilai',
      sort_by: 'name',
      className: 'border-b-2 text-neutral-500 text-[16px] font-semibold',
    },
    {
      header: 'IP Semester',
      className: 'border-b-2 text-neutral-500 text-[16px] font-semibold',
    },
    {
      header: 'Keterangan',
      className:
        'border-b-2 text-neutral-500 text-[16px] font-semibold rounded-t-sm',
    },
    {
      header: 'Actions',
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
            <button className="bg-primary-500 text-white text-[15px] px-5 py-1 rounded-md  flex gap-2 justify-center items-center">
              <BsPlus size={30} />
              <span>Sertifikat</span>
            </button>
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
            {data?.map((data, index) => {
              return (
                <tr key={index} className="border-b">
                  <td className="text-center">
                    <div className="flex text-neutral-500 justify-center text-[16px] font-semibold items-center py-1">
                      {index + 1}
                    </div>
                  </td>
                  <td>
                    <div className="flex text-neutral-500 justify-center text-[16px] font-semibold items-center py-1">
                      {data.matakuliah}
                    </div>
                  </td>
                  <td>
                    <div className="flex text-primary-500 justify-center text-[16px] font-semibold items-center py-1">
                      <a
                        href={`/nilai-sertifikat/nilai/detail-nilai/${nameMhs}/${idMhs}/${data.matakuliah}/${data.id}`}
                      >
                        Lihat Nilai
                      </a>
                    </div>
                  </td>
                  <td>
                    <div className="flex text-neutral-500 justify-center text-[16px] font-semibold items-center py-1">
                      {data.ip_semester}
                    </div>
                  </td>
                  <td>
                    <div className="flex text-neutral-500 text-[16px] font-semibold justify-center items-center py-1">
                      {data.keterangan}
                    </div>
                  </td>
                  <td>
                    <div className="flex text-neutral-500  justify-center items-center py-1">
                      <button className="p-2 bg-gray-200 rounded-full">
                        <BsPencilFill size={17} color="orange" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </ReusableTable>
        </div>
      </div>
    </>
  );
};
