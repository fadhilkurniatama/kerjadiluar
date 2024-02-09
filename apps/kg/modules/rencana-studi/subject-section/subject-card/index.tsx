import { Button } from '@kampus-gratis/components/atoms';
import { useTakeSubjectPlan } from 'apps/kg/hooks/rencana-studi/hooks';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { BsBookHalf } from 'react-icons/bs';
import { MdAvTimer, MdStickyNote2 } from 'react-icons/md';
import { toast } from 'react-toastify';
import TakeSubjectModal from './takesubjectmodal';

export interface DataCard {
  id?: string;
  name: string;
  credit: number;
  level: number;
  code: string;
  semester: number;
  thumbnail: string;
}

export const SubjectCard: React.FC<DataCard> = ({
  id,
  semester,
  code,
  credit,
  level,
  name,
  thumbnail,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate } = useTakeSubjectPlan();

  const handleTakeSubject = () => {
    try {
      mutate(id as string, {
        onSuccess: () => {
          toast.success('Berhasil Mengajukan Matakuliah', {
            position: 'top-right',
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light',
          });
        },
        onError: (error) => {
          if (
            error.response?.data &&
            error.response?.data.message === 'Subject cannot be taken yet'
          ) {
            toast.error('Kuliah Ini Belum Tersedia', {
              position: 'top-right',
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: 'light',
            });
          } else if (
            error.response?.data &&
            error.response?.data.message === 'You already enroll this Subject'
          ) {
            toast.error('Kamu Telah Memilih Mata Kuliah Ini', {
              position: 'top-right',
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: 'light',
            });
          } else {
            const errorMessage = error.response?.data.message;
            toast.error(`Error: ${errorMessage}`, {
              position: 'top-right',
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: 'light',
            });
          }
          setIsOpen(!isOpen);
        },
      });
    } catch (err) {
      return err;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg flex flex-col justify-between min-w-[300px]">
      <div className="w-full p-4 relative">
        <Image
          src={thumbnail}
          alt=""
          width={0}
          height={0}
          sizes="100vh"
          style={{
            width: 'auto',
            minWidth: '100%',
            height: '150px',
            objectFit: 'cover',
          }}
          className="rounded-lg"
        />
        <div className="absolute top-6 right-6 bg-red-900 text-white px-2 py-1 text-[10px] rounded-md">
          <span>
            Tingkat Kesulitan:
            {level === 1 ? ' Dasar' : level === 2 ? ' Menengah' : ' Lanjutan'}
          </span>
        </div>
      </div>

      <div className=" pt-0 p-4 h-full flex flex-col justify-between">
        <div>
          <div>
            <span className="text-gray-400 text-sm font-medium">{code}</span>
          </div>

          <h5 className="my-2 text-lg font-bold tracking-tight text-gray-900 line-clamp-2">
            {name}
          </h5>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1">
              <BsBookHalf className="text-blue-500" />
              Semester {semester}
            </div>
            <div className="flex items-center gap-1">
              <MdStickyNote2 className="text-green-500" />
              {credit} SKS
            </div>
            <div className="flex items-center gap-1">
              <MdAvTimer className="text-red-400" />0 Modul
            </div>
          </div>
        </div>
        <div className="pt-8 flex justify-between gap-2 font-medium">
          <Link
            href={`/rencana-studi/detail-rencana-studi/${id}`}
            className="w-full"
          >
            <Button
              type="button"
              className="inline-flex justify-center items-center w-full px-3 py-2 text-sm font-medium text-center text-primary-500 border-2 border-primary-500 rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 "
            >
              Detail
            </Button>
          </Link>
          <Button
            type="button"
            className="inline-flex justify-center items-center w-full px-3 py-2 text-sm font-medium text-center text-white bg-primary-500 rounded-lg hover:bg-primary-600 focus:ring-4 focus:outline-none focus:ring-blue-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            Ambil
          </Button>
        </div>
        <TakeSubjectModal
          handleClick={handleTakeSubject}
          closeModal={() => setIsOpen(!isOpen)}
          isOpen={isOpen}
        />
      </div>
    </div>
  );
};
