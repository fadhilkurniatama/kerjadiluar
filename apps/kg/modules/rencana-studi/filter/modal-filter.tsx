import { Dialog, Disclosure, Transition } from '@headlessui/react';
import {
  Major,
  TFaculty,
  TFilterData,
} from '@kampus-gratis/apps/kg/types/rencana-studi';
import { Button } from '@kampus-gratis/components/atoms';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { IoChevronUpCircleOutline } from 'react-icons/io5';

export default function FilterModalStudyPlan({
  isOpen,
  setIsOpen,
  data,
  defaultFaculty,
  defaultMajor,
}: {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  data: TFilterData;
  defaultFaculty?: TFaculty;
  defaultMajor?: Major;
}) {
  const [isMore, setIsMore] = useState(false);

  const searchParams = useSearchParams();
  const params = useMemo(
    () => new URLSearchParams(searchParams),
    [searchParams],
  );
  const router = useRouter();

  const [selectedFaculty, setSelectedFaculty] = useState<TFaculty | undefined>(
    defaultFaculty || undefined,
  );
  const [selectedMajor, setSelectedMajor] = useState<Major | undefined>(
    defaultMajor || undefined,
  );
  const [selectedSemester, setSelectedSemester] = useState<number | undefined>(
    undefined,
  );
  const [selectedCredit, setSelectedCredit] = useState<number | undefined>(
    undefined,
  );
  const [selectedLevel, setSelectedLevel] = useState<number | undefined>(
    undefined,
  );

  function closeModal() {
    setIsOpen(false);
  }

  const handleFilter = (
    faculty: string,
    major?: string,
    semester?: number,
    credit?: number,
    level?: number,
  ) => {
    toast.dismiss();
    if (!major) {
      return toast.error('Kamu belum memilih jurusan');
    }
    params.delete('faculty');
    params.delete('major');
    params.delete('semester');
    params.delete('credit');
    params.delete('level');
    params.set('faculty', faculty);
    params.set('major', major);
    semester && params.set('semester', semester.toString());
    credit && params.set('credit', credit.toString());
    level && params.set('level', level.toString());
    router.replace(`?${params.toString()}`);
    closeModal();
  };

  const handleReset = () => {
    setSelectedFaculty(defaultFaculty || undefined);
    setSelectedMajor(defaultMajor || undefined);
    setSelectedSemester(undefined);
    setSelectedCredit(undefined);
    setSelectedLevel(undefined);
  };

  return (
    <>
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25" />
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
                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-bold leading-6 text-blue-base"
                  >
                    Filter Rencana Studi
                  </Dialog.Title>
                  <div className="">
                    <div className="py-5 flex flex-col gap-3 ">
                      <div className="pb-2">
                        <p className="text-sm font-semibold mb-3">Fakultas</p>
                        <section className="flex flex-wrap gap-2">
                          {data.faculties.map((item) => (
                            <Button
                              key={item.id}
                              type="button"
                              className={`flex px-6 py-3 gap-2 text-sm items-center leading-none rounded-md justify-center transition 
                                  ${
                                    selectedFaculty?.id === item.id
                                      ? 'bg-rose-500 text-white'
                                      : 'border border-rose-500 text-rose-500 hover:bg-rose-100'
                                  }
                                `}
                              onClick={() => {
                                setSelectedFaculty(item);
                                setSelectedMajor(undefined);
                              }}
                            >
                              {item.name}
                            </Button>
                          ))}
                        </section>
                      </div>

                      {selectedFaculty && (
                        <div className="pb-2">
                          <p className="text-sm font-semibold mb-3">Jurusan</p>
                          <section className="flex flex-wrap gap-2">
                            {data.majors
                              .filter(
                                (item) =>
                                  item.faculty_id === selectedFaculty.id,
                              )
                              .map((item) => (
                                <Button
                                  key={item.id}
                                  type="button"
                                  className={`flex px-6 py-3 gap-2 text-sm items-center leading-none rounded-md transition min-w-[120px] justify-center 
                                  ${
                                    selectedMajor?.id === item.id
                                      ? 'bg-[#3181AC] text-white'
                                      : 'border border-primary-500 text-primary-500 hover:bg-primary-100/50'
                                  }
                                `}
                                  onClick={() => setSelectedMajor(item)}
                                >
                                  {item.name}
                                </Button>
                              ))}
                          </section>
                        </div>
                      )}
                      <div className="">
                        <Disclosure>
                          {({ open }) => (
                            <>
                              <Disclosure.Button
                                className={`flex w-full justify-between  bg-neutral-100 px-4 py-2 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-200 focus:outline-none focus-visible:ring focus-visible:ring-neutral-500/75 first-letter:
                                  ${open ? 'rounded-t-md' : 'rounded-md'}
                                  `}
                              >
                                <span>
                                  {open
                                    ? 'Sembunyikan'
                                    : 'Tampilkan Lebih banyak'}
                                </span>
                                <IoChevronUpCircleOutline
                                  className={`${
                                    open ? 'rotate-180 transform' : ''
                                  } h-5 w-5 text-neutral-500`}
                                />
                              </Disclosure.Button>
                              <Disclosure.Panel className="text-sm text-gray-500">
                                <div className="border border-t-0 border-neutral-200 p-4 rounded-b-md">
                                  <div className="flex md:flex-row flex-col w-full">
                                    <div className="w-full pb-2">
                                      <p className="text-sm font-semibold mb-3">
                                        Semester
                                      </p>
                                      <section className="flex flex-wrap gap-2">
                                        {data.semesters.map((item) => (
                                          <Button
                                            key={item}
                                            type="button"
                                            className={`flex px-2 py-3 gap-2 text-sm items-center leading-none rounded-md transition 
                                            ${
                                              selectedSemester === item
                                                ? 'bg-neutral-800 text-white'
                                                : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                                            }
                                            `}
                                            onClick={() =>
                                              setSelectedSemester(item)
                                            }
                                          >
                                            Semester {item}
                                          </Button>
                                        ))}
                                      </section>
                                    </div>

                                    <div className="w-full pb-2">
                                      <p className="text-sm font-semibold mb-3">
                                        SKS
                                      </p>
                                      <section className="flex flex-wrap gap-2">
                                        {data.credits.map((item) => (
                                          <Button
                                            key={item}
                                            type="button"
                                            className={`flex px-2 py-3 gap-2 text-sm items-center leading-none rounded-md transition 
                                            ${
                                              selectedCredit === item
                                                ? 'bg-neutral-800 text-white'
                                                : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                                            }
                                            `}
                                            onClick={() =>
                                              setSelectedCredit(item)
                                            }
                                          >
                                            {item} SKS
                                          </Button>
                                        ))}
                                      </section>
                                    </div>

                                    <div className="w-full pb-2">
                                      <p className="text-sm font-semibold mb-3">
                                        Tingkatan
                                      </p>
                                      <section className="flex flex-wrap gap-2">
                                        {data.levels.map((item) => (
                                          <Button
                                            key={item}
                                            type="button"
                                            className={`flex px-2 py-3 gap-2 text-sm items-center leading-none rounded-md transition 
                                                ${
                                                  selectedLevel === item
                                                    ? 'bg-neutral-800 text-white'
                                                    : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                                                }
                                                `}
                                            onClick={() =>
                                              setSelectedLevel(item)
                                            }
                                          >
                                            Tingkatan {item}
                                          </Button>
                                        ))}
                                      </section>
                                    </div>
                                  </div>
                                </div>
                              </Disclosure.Panel>
                            </>
                          )}
                        </Disclosure>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          type="button"
                          className="w-full flex px-2 py-3 gap-2 items-center outline-none border border-gray-300 text-gray-500 rounded-md justify-center hover:bg-gray-200"
                          onClick={handleReset}
                        >
                          Reset
                        </Button>
                        <Button
                          type="button"
                          className="w-full flex px-2 py-3 gap-2 items-center bg-blue-base text-white rounded-md justify-center hover:bg-blue-base/80 transition"
                          onClick={() =>
                            handleFilter(
                              selectedFaculty?.id || '',
                              selectedMajor?.id || '',
                              selectedSemester,
                              selectedCredit,
                              selectedLevel,
                            )
                          }
                        >
                          Terapkan
                        </Button>
                      </div>
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
