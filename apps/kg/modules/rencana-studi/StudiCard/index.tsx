import Image from 'next/image';
import { TSubject } from '../../../types/rencana-studi';
import React, { FC, Fragment, useState } from 'react';
import Link from 'next/link';
import { BsBookHalf, BsCheckCircleFill } from 'react-icons/bs';
import { MdStickyNote2 } from 'react-icons/md';
import { MdAvTimer } from 'react-icons/md';
import { Button } from '@kampus-gratis/components/atoms';
import { useTakeSubjectPlan } from '../../../hooks/rencana-studi/hooks';
import { toast } from 'react-toastify';
import { Dialog, Transition } from '@headlessui/react';

export const StudiCard: FC<{ subject: TSubject }> = ({ subject }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate } = useTakeSubjectPlan();

  const handlTakeSubject = () => {
    try {
      if (subject?.id) {
        mutate(subject?.id, {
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
            toast.error(error && 'Gagal Mengajukan Matakuliah', {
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
        });

        setIsOpen(false);
      }
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-lg  flex flex-col justify-between">
      <div className="w-full p-4 relative">
        <Image
          src={subject.thumbnail}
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
            {subject.level === 1
              ? ' Dasar'
              : subject.level === 2
              ? ' Menengah'
              : ' Lanjutan'}
          </span>
        </div>
      </div>

      <div className=" pt-0 p-4 h-full flex flex-col justify-between">
        <div>
          <div>
            <span className="text-gray-400 text-sm font-medium">
              {subject.code}
            </span>
          </div>

          {/* <span className="border border-gray-400 text-xs font-medium me-2 px-2.5 py-0.5 rounded-md w-fit">
            Semester {subject.semester}
          </span> */}

          <h5 className="my-2 text-lg font-bold tracking-tight text-gray-900">
            {subject.name}
          </h5>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1">
              <BsBookHalf className="text-blue-500" />
              Semester {subject.semester}
            </div>
            <div className="flex items-center gap-1">
              <MdStickyNote2 className="text-green-500" />
              {subject.credit} SKS
            </div>
            <div className="flex items-center gap-1">
              <MdAvTimer className="text-red-400" />0 Modul
            </div>
          </div>
        </div>

        <div className="pt-4 flex gap-2 justify-between">
          <Link
            href={`/rencana-studi/detail-rencana-studi/${subject.id}`}
            className="inline-flex justify-center items-center w-full px-3 py-2 text-sm font-medium text-center text-primary-500 border-2 border-primary-500 rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 "
          >
            Detail
          </Link>
          <button
            type="button"
            className="inline-flex justify-center items-center w-full px-3 py-2 text-sm font-medium text-center text-white bg-primary-500 rounded-lg hover:bg-primary-600 focus:ring-4 focus:outline-none focus:ring-blue-300"
            onClick={() => setIsOpen(true)}
          >
            Ambil
          </button>
          <Transition appear show={isOpen} as={Fragment}>
            <Dialog
              as="div"
              className="relative z-[100]"
              onClose={() => setIsOpen(false)}
            >
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <div className="fixed inset-0 bg-black bg-opacity-25" />
              </Transition.Child>

              <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4 text-center">
                  <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 scale-95"
                    enterTo="opacity-100 scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 scale-100"
                    leaveTo="opacity-0 scale-95"
                  >
                    <Dialog.Panel className="w-full sm:min-w-[600px] max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-center align-middle shadow-xl transition-all flex justify-center items-center flex-col">
                      <BsCheckCircleFill
                        size={30}
                        color="#3EB449"
                        className="mb-3"
                      />
                      <Dialog.Title
                        as="h3"
                        className="text-lg font-semibold leading-6 text-gray-900 mb-3"
                      >
                        Apakah Anda yakin ingin mengajukan Mata Kuliah ini ?
                      </Dialog.Title>
                      <p className="text-sm text-gray-500">
                        Cek kembali pengajuan dengan benar!
                      </p>
                      <div className="flex gap-3 justify-center w-full mt-6">
                        <button
                          type="button"
                          onClick={() => setIsOpen(false)}
                          className="text-primary-500 px-5 py-1 bg-white rounded-lg border-2 border-primary-500 border-solid"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={handlTakeSubject}
                          className="text-white px-5 py-1 bg-primary-500 rounded-lg border-2 border-transparent border-solid"
                        >
                          Ajukan
                        </button>
                      </div>
                    </Dialog.Panel>
                  </Transition.Child>
                </div>
              </div>
            </Dialog>
          </Transition>
        </div>
      </div>
    </div>
  );
};
