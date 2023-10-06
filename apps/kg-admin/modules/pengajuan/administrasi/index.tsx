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
import Modal from '../../../components/modal/Modal';
import Image from 'next/image';

function PengajuanAdmModule() {
  const data = FakeDummyData;
  const [sortColumn, setSortColumn] = useState<string>('_id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('SEMUA');
  const [accModal, setAccModal] = useState(false);
  const [rejectModal, setRejectModal] = useState(false);
  const [doneAccModal, setDoneAccModal] = useState(false);
  const [doneRejectModal, setDoneRejectModal] = useState(false);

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
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(header);
      setSortOrder('asc');
    }
  };

  const handleClickDone = () => {
    setAccModal(false);
    setDoneAccModal(true);
  };

  const handleClickReject = () => {
    setRejectModal(false);
    setDoneRejectModal(true);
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
              <p className="text-primary-base text-[14px]">Sort By</p>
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
                    {data.email}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 text-secondary-600 hover:underline">
                    <Link
                      href={`/pengajuan/administrasi/informasi-diri/${index}`}
                    >
                      <h3 className="text-primary-base">Lihat Berkas</h3>
                    </Link>
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 gap-2">
                    <span
                      onClick={() => setAccModal(true)}
                      className="cursor-pointer"
                    >
                      <IconAccept />
                    </span>
                    <Modal isVisible={accModal}>
                      <div className="flex flex-col gap-y-4 items-center justify-center">
                        <Image
                          src={'/assets/accept.svg'}
                          alt="accept"
                          width={50}
                          height={50}
                        />
                        <h1 className="font-bold text-xl">Konfirmasi</h1>
                        <p className="text-base font-thin">
                          Apakah anda ingin menyetujui Pengajuan Administrasi
                          ini?
                        </p>
                        <div className="flex gap-3 w-full h-[40px]">
                          <Button
                            plus={false}
                            buttonStyle="flex items-center justify-center bg-transparent border-[3px] border-primary-base w-full px-3 rounded-[8px] text-primary-base"
                            onClick={() => setAccModal(false)}
                          >
                            Batal
                          </Button>
                          <Button
                            plus={false}
                            buttonStyle="flex items-center justify-center bg-primary-base w-full px-3 rounded-[8px] text-white"
                            onClick={handleClickDone}
                          >
                            Setujui
                          </Button>
                        </div>
                      </div>
                    </Modal>
                    <span
                      onClick={() => setRejectModal(true)}
                      className="cursor-pointer"
                    >
                      <IconReject />
                    </span>
                    <Modal isVisible={rejectModal}>
                      <div className="flex flex-col gap-y-4 items-center justify-center">
                        <Image
                          src={'/assets/reject.svg'}
                          alt="accept"
                          width={50}
                          height={50}
                        />
                        <h1 className="font-bold text-xl">Konfirmasi</h1>
                        <p className="text-base font-thin">
                          Apakah anda ingin menolak Pengajuan Administrasi ini?
                        </p>
                        <div className="flex gap-3 w-full h-[40px]">
                          <Button
                            plus={false}
                            buttonStyle="flex items-center justify-center bg-transparent border-[3px] border-primary-base w-full px-3 rounded-[8px] text-primary-base"
                            onClick={() => setRejectModal(false)}
                          >
                            Batal
                          </Button>
                          <Button
                            plus={false}
                            buttonStyle="flex items-center justify-center bg-primary-base w-full px-3 rounded-[8px] text-white"
                            onClick={handleClickReject}
                          >
                            Tolak
                          </Button>
                        </div>
                      </div>
                    </Modal>
                    <Modal isVisible={doneAccModal}>
                      <div className="flex flex-col gap-y-4 items-center justify-center">
                        <Image
                          src={'/assets/accept.svg'}
                          alt="accept"
                          width={50}
                          height={50}
                        />
                        <Image
                          src={'/assets/popup-confirm.svg'}
                          alt="popup"
                          width={70}
                          height={70}
                        />
                        <h1 className="font-bold text-xl">
                          Berhasil Menyutujui Administrasi
                        </h1>
                        <Button
                          plus={false}
                          buttonStyle="flex items-center justify-center bg-primary-base w-1/2 py-2 px-3 rounded-[8px] text-white"
                          onClick={() => setDoneAccModal(false)}
                        >
                          Back
                        </Button>
                      </div>
                    </Modal>
                    <Modal isVisible={doneRejectModal}>
                      <div className="flex flex-col gap-y-4 items-center justify-center">
                        <Image
                          src={'/assets/reject.svg'}
                          alt="reject"
                          width={50}
                          height={50}
                        />
                        <Image
                          src={'/assets/popup-confirm.svg'}
                          alt="popup"
                          width={70}
                          height={70}
                        />
                        <h1 className="font-bold text-xl">
                          Berhasil Menolak Administrasi
                        </h1>
                        <Button
                          plus={false}
                          buttonStyle="flex items-center justify-center bg-primary-base w-1/2 py-2 px-3 rounded-[8px] text-white"
                          onClick={() => setDoneRejectModal(false)}
                        >
                          Back
                        </Button>
                      </div>
                    </Modal>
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
