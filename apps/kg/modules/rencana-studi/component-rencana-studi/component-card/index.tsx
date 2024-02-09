import { Button } from '@kampus-gratis/components/atoms';
import { cn } from '@nextui-org/react';
import { useTakeSubjectPlan } from 'apps/kg/hooks/rencana-studi/hooks';
import Link from 'next/link';
import React, { useState } from 'react';
import { LuBookOpen } from 'react-icons/lu';
import { MdOutlinePeopleOutline } from 'react-icons/md';
import { toast } from 'react-toastify';
import TakeSubjectModal from '../../subject-section/subject-card/takesubjectmodal';

export interface DataCard {
  id?: string;
  name: string;
  credit: number;
  level: number;
  code: string;
  semester: number;
}

export const CardStudi: React.FC<DataCard> = ({
  id,
  semester,
  code,
  credit,
  level,
  name,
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
    <div
      className={cn(
        `flex flex-col p-5 gap-5 col-span-1 shadow-lg rounded-md min-w-[300px]`,
        semester === 1
          ? 'bg-[#F9FFEA]'
          : semester === 2
          ? 'bg-[#EBF5FF]'
          : semester === 3
          ? 'bg-[#F6F5FF]'
          : semester === 4
          ? 'bg-[#F3FAF7]'
          : semester === 5
          ? 'bg-yellow-100'
          : semester === 6
          ? 'bg-error-100'
          : semester === 7
          ? 'bg-success-100'
          : 'bg-white'
      )}
    >
      <div
        className={cn(
          'flex justify-between text-white text-sm items-center px-4 py-1 rounded-md',
          semester === 1
            ? 'bg-[#9AC827]'
            : semester === 2
            ? 'bg-[#3F83F8]'
            : semester === 3
            ? 'bg-[#9061F9]'
            : semester === 4
            ? 'bg-[#0E9F6E]'
            : semester === 5
            ? 'bg-yellow-500'
            : semester === 6
            ? 'bg-error-500'
            : semester === 7
            ? 'bg-success-500'
            : ''
        )}
      >
        <div>{code}</div>
        <div>{level === 1 ? 'Dasar' : level === 2 ? 'Menengah' : 'Lanjut'}</div>
      </div>
      <div className="h-24 font-medium">{name}</div>
      <div className="flex justify-start items-center gap-5">
        <div className="flex justify-center items-center gap-2">
          <LuBookOpen /> <div>{semester}</div>
        </div>
        <div className="flex justify-center items-center gap-2">
          <MdOutlinePeopleOutline />
          <div>{credit}</div>
        </div>
      </div>
      <div className="flex justify-between gap-2 font-medium">
        <Link
          href={`/rencana-studi/detail-rencana-studi/${id}`}
          className="w-full"
        >
          <Button
            type="button"
            className="w-full rounded-md py-2 border-2 text-primary-500 border-primary-500 bg-white"
          >
            Detail
          </Button>
        </Link>
        <Button
          type="button"
          className="bg-primary-500 text-white w-full rounded-md py-2"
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
  );
};
