import React, { useState } from 'react';
import { Modal } from "apps/kg-admin/components/popup/modal";
import { ReusableTable } from '../../../../components/reusable-table/reusable-table';
import { Button } from '../../../../../../libs/components/atoms/src/button/index';
import InputText from 'apps/kg-admin/components/input/text/InputText';
import InputJPG from 'apps/kg-admin/components/input/jpg/InputJPG';
import { ModalPopUpBerhasil } from '../../fakultas/popUp/popUpBerhasil';
import { useRecoilState } from 'recoil';
import { modalBerhasil, modalOpenState } from 'apps/kg-admin/recoil/atoms/rencana-studi';
import { UploadField } from '@kampus-gratis/components/atoms';
import { useForm } from 'react-hook-form';

export const ModalTambahProdi = () => {
  const {control} = useForm();
    const [isModalOpen, setIsModalOpen] = useRecoilState(modalOpenState);
  const [isModalBerhasilOpen, setIsModalBerhasilOpen] = useRecoilState(modalBerhasil);

  return (
    <div className="flex flex-col items-center justify-center pb-4 px-4  w-[500px]">
      <div className="w-full pb-3 flex flex-col gap-y-4 font">
      <InputText placeholder="Nama Program Studi" id='nama-prodi' name='nama-prodi' title='Nama Program Studi' onChange={(e) => {}}/>
      <InputText placeholder="Nama Kaprodi" id='nama-kaprodi' name='nama-kaprodi' title='Nama Kaprodi' onChange={(e) => {}}/>
      <UploadField name='gambar-prodi' variant='md' control={control} accepted='.jpg' label='Gambar' required/>
      </div>
      <div className="w-full">
       
      </div>
      <div className="flex pt-5 w-full justify-center">
        <Button
          type="button"
          className="py-2.5 px-24    min-w-[122px] text-sm font-bold transition-colors ease-in-out relative z-10 rounded-md duration-300  flex items-center justify-center gap-2 bg-blue-base text-white hover:border-version2-300 "
            onClick={() => {
              setIsModalOpen(false)
              setIsModalBerhasilOpen(true);
            }}
        >
         Tambah
        </Button>
        
      </div>
    
    </div>
  );
};
