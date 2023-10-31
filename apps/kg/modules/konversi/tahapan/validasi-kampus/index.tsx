import { Combobox } from '@headlessui/react';
import { Button, SelectField, TextField } from '@kampus-gratis/components/atoms';
import { queryPerguruanAsal } from 'apps/kg/recoil/atoms/validasi-kampus';
import { filterPerguruanAsal } from 'apps/kg/recoil/selectors/validasi-kampus';
import Link from 'next/link';
import { FC, ReactElement, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AiOutlineSearch } from 'react-icons/ai';
import { BiLeftArrowAlt, BiSave } from 'react-icons/bi';
import { useRecoilState, useRecoilValue } from 'recoil';

export const ValidasiKampusModule: FC = (): ReactElement => {
  const [query, setQuery] = useRecoilState(queryPerguruanAsal);
  const getSemuaPanduan = useRecoilValue(filterPerguruanAsal);
  const [selectedGlobal, setSelectedGlobal] = useState('');

  const { control } = useForm();

  return (
    <div className="  w-full mt-8 pb-[249px] flex flex-col justify-center items-center ">
      <div className="w-2/3 mx-8 rounded-md relative border-8">
        <div className="bg-blue-base py-6 text-center rounded-t-md">
          <h1 className="text-white text-xl font-bold ">
            Validasi Perguruan Tinggi Asal
          </h1>
        </div>
        <form action="">
          <div className="p-10">
            <div className="flex flex-col gap-y-4 pb-2">
              <label htmlFor="" className="font-bold">
                Nama Perguruan Tinggi Asal{' '}
                <span className="text-red-500">*</span>
              </label>
              <Combobox value={selectedGlobal} onChange={setSelectedGlobal}>
                <div
                  className={
                    'w-full flex bg-white h-[56px] pl-2 focus:outline-none rounded-[8px] border-2'
                  }
                >
                  <Combobox.Input
                    onChange={(event) => setQuery(event.target.value)}
                    value={query}
                    placeholder="-- Pilih Perguruan Tinggi --"
                    className={'w-full ml-3 bg-white focus:outline-none'}
                    required
                  />
                  <div className="flex items-center justify-item-center me-4">
                    <AiOutlineSearch className="text-2xl  text-neutral-400" />
                  </div>
                </div>

                <Combobox.Options
                  className={
                    'w-full h-[100px] overflow-y-scroll scrollbar-thin scrollbar-thumb-blue-base scrollbar-thumb-rounded-lg'
                  }
                >
                  <div className="bg-neutral-100 rounded-[8px]">
                    {getSemuaPanduan.map((dummy: any, i: any) => (
                      <Link href={`${dummy.href}`} key={i} className={'w-full'}>
                        <Combobox.Option
                          key={i}
                          value={dummy.title}
                          className={
                            'py-3 block z-10 hover:bg-neutral-200 pl-6 rounded-[8px] text-[12px]'
                          }
                        >
                          {dummy.title}
                        </Combobox.Option>
                      </Link>
                    ))}
                  </div>
                </Combobox.Options>
              </Combobox>
            </div>
            <div className="flex flex-col gap-y-4 py-4">
              <label htmlFor="" className="font-bold">
                Nama Perguruan Tinggi Asal{' '}
                <span className="text-red-500">*</span>
              </label>
              <Combobox value={selectedGlobal} onChange={setSelectedGlobal}>
                <div
                  className={
                    'w-full flex bg-white h-[56px] pl-2 focus:outline-none rounded-[8px] border-2'
                  }
                >
                  <Combobox.Input
                    onChange={(event) => setQuery(event.target.value)}
                    value={query}
                    placeholder="-- Pilih Perguruan Tinggi --"
                    className={'w-full ml-3 bg-white focus:outline-none'}
                  />
                  <div className="flex items-center justify-item-center me-4">
                    <AiOutlineSearch className="text-2xl  text-neutral-400" />
                  </div>
                </div>

                <Combobox.Options
                  className={
                    'w-full h-[100px] overflow-y-scroll scrollbar-thin scrollbar-thumb-blue-base scrollbar-thumb-rounded-lg'
                  }
                >
                  <div className="bg-neutral-100 rounded-[8px]">
                    {getSemuaPanduan.map((dummy: any, i: any) => (
                      <Link href={`${dummy.href}`} key={i} className={'w-full'}>
                        <Combobox.Option
                          key={i}
                          value={dummy.title}
                          className={
                            'py-3 block z-10 hover:bg-neutral-200 pl-6 rounded-[8px] text-[12px]'
                          }
                        >
                          {dummy.title}
                        </Combobox.Option>
                      </Link>
                    ))}
                  </div>
                </Combobox.Options>
              </Combobox>
            </div>
            <div className="flex flex-col gap-y-4 py-4">
              <label htmlFor="" className="font-bold">
                Nama Perguruan Tinggi Asal{' '}
                <span className="text-red-500">*</span>
              </label>
              <Combobox value={selectedGlobal} onChange={setSelectedGlobal}>
                <div
                  className={
                    'w-full flex bg-white h-[56px] pl-2 focus:outline-none rounded-[8px] border-2'
                  }
                >
                  <Combobox.Input
                    onChange={(event) => setQuery(event.target.value)}
                    value={query}
                    placeholder="-- Pilih Perguruan Tinggi --"
                    className={'w-full ml-3 bg-white focus:outline-none'}
                  />
                  <div className="flex items-center justify-item-center me-4">
                    <AiOutlineSearch className="text-2xl  text-neutral-400" />
                  </div>
                </div>

                <Combobox.Options
                  className={
                    'w-full h-[100px] overflow-y-scroll scrollbar-thin scrollbar-thumb-blue-base scrollbar-thumb-rounded-lg'
                  }
                >
                  <div className="bg-neutral-100 rounded-[8px]">
                    {getSemuaPanduan.map((dummy: any, i: any) => (
                      <Link href={`${dummy.href}`} key={i} className={'w-full'}>
                        <Combobox.Option
                          key={i}
                          value={dummy.title}
                          className={
                            'py-3 block z-10 hover:bg-neutral-200 pl-6 rounded-[8px] text-[12px]'
                          }
                        >
                          {dummy.title}
                        </Combobox.Option>
                      </Link>
                    ))}
                  </div>
                </Combobox.Options>
              </Combobox>
            </div>
            <div className="flex gap-x-2 justify-between w-full">
              <TextField
                name="nim"
                label="NIM Asal"
                required
                variant="md"
                control={control}
                className="w-full"
              />
              <TextField
                name="nim"
                label="IPK Asal"
                required
                variant="md"
                control={control}
                className="w-full"
              />
            </div>
            <div className='flex flex-col gap-y-4 w-full'>
            <SelectField
              name="jenjang"
              label="Fakultas Yang Akan di ambil di Kampus Gratis"
              required
              control={control}
              className="w-full"
              options={[
                { value: 'S1', label: 'S1' },
                { value: 'S2', label: 'S2' },
                { value: 'S3', label: 'S3' },
              ]}
              variant="md"
              placeholder="Pilih"
            />
            <SelectField
              name="jenjang"
              label="Fakultas Yang Akan di ambil di Kampus Gratis"
              required
              control={control}
              className="w-full"
              options={[
                { value: 'S1', label: 'S1' },
                { value: 'S2', label: 'S2' },
                { value: 'S3', label: 'S3' },
              ]}
              variant="md"
              placeholder="Pilih"
            />
            </div>
            <div className="flex gap-x-4 pt-4 w-full justify-center">
            <Button
              type="button"
              className="bg-white border-2 font-semibold py-2 border-blue-base px-10 text-blue-base rounded-md flex items-center justify-center gap-x-2"
            >
              <BiLeftArrowAlt size={20}/>
              Kembali
            </Button>
            <Button
              type="button"
              className="bg-blue-base font-semibold py-2 px-4 text-white rounded-md flex items-center justify-center gap-x-2"
            >
              <BiSave size={20}/>
              Simpan dan Lanjut
            </Button>
          </div>
          </div>
        
        </form>
      </div>
    </div>
  );
};
