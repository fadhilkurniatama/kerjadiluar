'use client';

import React, { FC, Fragment, Suspense, useEffect, useState } from 'react';

import { Dialog, Transition } from '@headlessui/react';

import UndefinedImg from '../../../public/images/mystudy/mystudy-module/orang-bingung.svg';

import Image from 'next/image';
import { Tab } from '@headlessui/react';
import { toast } from 'react-toastify';
import { BreadCrumb, Button, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { IoShareSocial } from 'react-icons/io5';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import DeskripsiSection from './section/deskripsi';
import PertemuanSection from './section/pertemuan';
import SideSectionDetail from './section/side';
import {
  useGetDetailStudyPlan,
  useTakeSubjectPlan,
} from '../../../hooks/rencana-studi/hooks';
import { BsCheckCircleFill } from 'react-icons/bs';

type PropsType = {
  id: string;
};

const DetailStudyplanModule: FC<PropsType> = ({ id }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { data, isLoading } = useGetDetailStudyPlan(id);

  const { mutate } = useTakeSubjectPlan();

  const detailSubjects = data?.data;

  const detailStudyPlanBreadcrumb = [
    {
      name: 'Beranda',
      link: '/',
    },
    {
      name: 'Rencana Studi',
      link: '/rencana-studi',
    },
    {
      name: `${detailSubjects?.name}`,
      link: `/rencana-studi/detail-rencana-studi/${detailSubjects?.id}`,
    },
  ];
  const query = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const [active, setactive] = useState('deskripsi');

  useEffect(() => {
    if (query.get('tab') === 'deskripsi') {
      setactive('deskripsi');
    } else if (query.get('tab') === 'pertemuan') {
      setactive('pertemuan');
    }
  }, [query, router, active]);

  function closeModal() {
    setIsOpen(false);
  }

  function openModal() {
    setIsOpen(true);
  }

  const handleClick = () => {
    try {
      if (detailSubjects?.id) {
        const subjectIdValue = detailSubjects.id;
        mutate(subjectIdValue, {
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

        closeModal()
      }
    } catch (err) {
      console.log(err);
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <BreadCrumb bgColor="bg-neutral-50" items={detailStudyPlanBreadcrumb} />
      <main className="py-2 px-1 md:px-7 lg:px-16 bg-neutral-50 min-h-[calc(100vh-193px)] w-full overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row gap-5 max-h-max">
            <section className="w-full bg-white rounded-lg p-6">
              <Image
                src={detailSubjects?.detail?.thumbnail ?? UndefinedImg}
                alt="detail-matakuliah"
                width={1000}
                height={500}
                className="object-cover rounded-lg shadow-md max-h-[500px] w-full mx-auto"
                priority
                quality={100}
              />
              <div className="flex flex-col lg:flex-row mt-10">
                <section className="w-full flex flex-col gap-1">
                  <h1 className="text-xl md:text-2xl font-semibold">
                    {detailSubjects?.name}
                  </h1>
                </section>
                <section className="basis-1/2 flex gap-2 lg:justify-end items-center my-7 lg:my-0">
                  <Button
                    type="button"
                    onClick={openModal}
                    className="flex py-2 px-3 rounded-md gap-2 justify-center items-center bg-primary-500 text-white"
                  >
                    Mengajukan
                  </Button>

                  {/* Modal */}
                  <Transition appear show={isOpen} as={Fragment}>
                    <Dialog
                      as="div"
                      className="relative z-[100]"
                      onClose={closeModal}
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
                                Apakah Anda yakin ingin mengajukan Mata Kuliah
                                ini ?
                              </Dialog.Title>
                              <p className="text-sm text-gray-500">
                                Cek kembali pengajuan dengan benar!
                              </p>
                              <div className="flex gap-3 justify-center w-full mt-6">
                                <button
                                  type="button"
                                  onClick={closeModal}
                                  className="text-primary-500 px-5 py-1 bg-white rounded-lg border-2 border-primary-500 border-solid"
                                >
                                  Batal
                                </button>
                                <button
                                  type="button"
                                  onClick={handleClick}
                                  className="text-white px-5 py-1 bg-primary-500 rounded-lg border-2 border-transparent border-solid"
                                >
                                  Selesai
                                </button>
                              </div>
                            </Dialog.Panel>
                          </Transition.Child>
                        </div>
                      </div>
                    </Dialog>
                  </Transition>
                  {/* End Modal */}

                  <Button
                    type="button"
                    className="flex py-2 px-3 rounded-md gap-2 justify-center items-center border-2 border-primary-500 text-primary-500"
                  >
                    <p>Bagikan</p>
                    <IoShareSocial size={20} />
                  </Button>
                </section>
              </div>
              <div className="my-5">
                <Tab.Group>
                  <Tab.List
                    as={'div'}
                    className="flex gap-6 px-2 mb-10 text-lg font-medium border-b-2 text-neutral-400"
                  >
                    <Tab
                      className={`${
                        active === 'deskripsi'
                          ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                          : ''
                      } py-2 px-4 cursor-pointer`}
                      as={'div'}
                      onClick={() => {
                        setactive('deskripsi');
                        router.push(`${pathName}?tab=deskripsi`);
                      }}
                    >
                      Deskripsi
                    </Tab>
                    <Tab
                      className={`${
                        active === 'pertemuan'
                          ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                          : ''
                      } py-2 px-4 cursor-pointer`}
                      as={'div'}
                      onClick={() => {
                        setactive('pertemuan');
                        router.push(`${pathName}?tab=pertemuan`);
                      }}
                    >
                      Pertemuan
                    </Tab>
                  </Tab.List>
                  <Tab.Panels>
                    <Suspense fallback={'Loading...'}>
                      {active === 'deskripsi' && (
                        <DeskripsiSection data={detailSubjects} />
                      )}
                    </Suspense>
                    <Suspense fallback={'Loading...'}>
                      {active === 'pertemuan' && <PertemuanSection id={id} />}
                    </Suspense>
                  </Tab.Panels>
                </Tab.Group>
              </div>
            </section>
            <section className="basis-1/2 py-2 px-4">
              <SideSectionDetail />
            </section>
          </div>
        </div>
      </main>
    </>
  );
};

export default DetailStudyplanModule;
