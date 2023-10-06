'use client';
import React, { useState } from 'react';
import Button from '../../../components/button/Button';
import Searchbar from '../../../components/searchbar/Searchbar';
import { ReusableTable } from '../../../components/reusable-table/reusable-table';
import Link from 'next/link';
import FakeDummyData from './MOCK_DATA.json';
import { IconAccept } from '../../../components/icons/ic-accept';
import { IconReject } from '../../../components/icons/ic-reject';
import { BsChevronDown } from 'react-icons/bs';

function PengajuanAdmModule() {
  const data = FakeDummyData;
  const [sortColumn, setSortColumn] = useState<string>('_id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('SEMUA');

  const columns = [
    { header: 'No', className: 'w-[20px] h-10' },
    {
      header: 'Nama Mahasiswa',
      className: 'text-center',
    },
    {
      header: 'Tanggal Pengajuan',
      hasSorting: true,
      sort_by: 'tanggal_pengajuan',
    },
    { header: 'Email' },
    { header: 'Berkas' },
    { header: 'Action' },
  ];

  const handleSort = (header: string) => {
    if (sortColumn === header) {
      // If the same column is clicked, toggle the sorting order
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // If a different column is clicked, set it as the new sorting column and default to ascending order
      setSortColumn(header);
      setSortOrder('asc');
    }
  };

  return (
    <>
      <div className="flex justify-between w-full pt-3">
        <p className="flex justify-center place-items-center font-semibold">
          Pengajuan Administrasi Mahasiswa
        </p>
        <div className="flex gap-4">
        <button
          className="w-full h-[40px] rounded-[8px] text-center border-[3px] border-primary-base relative px-3"
          onClick={() => setOpen(open == true ? false : true)}
        >
          <div className="my-auto flex justify-center items-center gap-2">
            <p className="text-primary-base text-[14px]">
              Sort By
            </p>
            <BsChevronDown className="text-primary-base" />
          </div>
          {open && (
            <div className="flex justify-end container mt-[10px] z-[9000] absolute w-[150px] left-0 -bottom-32 ease-in-out ">
              <div className="w-[160px] h-[114px] rounded-[8px] text-center overflow-hidden shadow-2xl">
                <button
                  className="flex justify-start h-[38px] relative hover:bg-neutral-100 w-full bg-white "
                  onClick={() => setFilter('SEMUA')}
                >
                  <div
                    className={`h-full w-[5px] ${
                      filter == 'SEMUA' ? 'bg-primary-base' : 'bg-white'
                    } absolute left-0 overflow-hidden hover:bg-neutral-100`}
                  ></div>
                  <p className="text-[#262626] text-[14px] my-auto ml-3">
                    Semua
                  </p>
                </button>
                <button
                  className="flex justify-start h-[38px] relative hover:bg-neutral-100 w-full bg-white "
                  onClick={() => setFilter('ACCEPT')}
                >
                  <div
                    className={`h-full w-[5px] ${
                      filter == 'ACCEPT' ? 'bg-primary-base' : 'bg-white'
                    } absolute left-0 overflow-hidden hover:bg-neutral-100`}
                  ></div>
                  <p className="text-[#262626] text-[14px] my-auto ml-3">
                    Disetujui
                  </p>
                </button>
                <button
                  className="flex justify-start h-[38px] relative hover:bg-neutral-100 w-full bg-white "
                  onClick={() => setFilter('REJECT')}
                >
                  <div
                    className={`h-full w-[5px] ${
                      filter == 'REJECT' ? 'bg-primary-base' : 'bg-white'
                    } absolute left-0 overflow-hidden`}
                  ></div>
                  <p className="text-[#262626] text-[14px] my-auto ml-3">
                    Ditolak
                  </p>
                </button>
              </div>
            </div>
          )}
        </button>
          <Button
            plus={true}
            buttonStyle="flex items-center justify-center bg-primary-base w-full px-3 rounded-[8px] text-white"
            onClick={undefined}
          >
            Mahasiswa
          </Button>
          <Searchbar placeholder="search" />
        </div>
      </div>
      <div className="bg-white p-5 shadow-lg rounded-lg mt-5">
        <ReusableTable
          classBody="bg-[#fff] text-neutral-600 font-semibold text-light"
          classHead="bg-[#F5F8FF] text-neutral-600 border-b"
          columns={columns}
          MainTableSort={handleSort}
        >
          {data?.map((data, index) => {
            return (
              <tr key={index} className="border-b">
                <td className="text-center">
                  <div className="flex justify-center items-center py-2">
                    {index + 1}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.name}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.tanggal_pengajuan}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.email}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 text-secondary-600 hover:underline">
                    <Link href={`dashboard/user/detail-user/${index}`}>
                      <h3 className="text-primary-base">Lihat Berkas</h3>
                    </Link>
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 gap-2">
                    <IconAccept />
                    <IconReject />
                  </div>
                </td>
              </tr>
            );
          })}
        </ReusableTable>
      </div>
    </>
  );
}

export default PengajuanAdmModule;
