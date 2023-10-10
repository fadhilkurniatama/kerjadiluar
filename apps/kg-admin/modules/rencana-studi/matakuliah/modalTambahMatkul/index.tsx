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

export const ModalTambahMatkul = () => {
  const {control} = useForm();
    const [isModalOpen, setIsModalOpen] = useRecoilState(modalOpenState);
  const [isModalBerhasilOpen, setIsModalBerhasilOpen] = useRecoilState(modalBerhasil);

  return (
    <div className="flex flex-col items-center justify-center pb-4 px-4  w-[500px]">
      <div className="w-full pb-3 flex flex-col gap-y-4 font">
      <InputText placeholder="Program Studi" id='prodi' name='prodi' title='Program Studi' onChange={(e) => {}}/>
      <InputText placeholder="Nama Mata Kuliah" id='nama-matkul' name='nama-matkul' title='Nama Mata Kuliah' onChange={(e) => {}}/>
      <InputText placeholder="Jumlah SKS" id='jumlah-sks' name='jumlah-sks' title='Jumlah SKS' onChange={(e) => {}}/>
      <InputText placeholder="Deskripsi" id='deskripsi' name='deskripsi' title='Deskripsi' onChange={(e) => {}}/>
      <UploadField name='gambar-matkul' variant='md' control={control} accepted='.jpg' label='Gambar' required/>
      <InputText placeholder="Indikator" id='indikator' name='indikator' title='Indikator' onChange={(e) => {}}/>
      <InputText placeholder="Pengalaman Pembelajaran" id='pengalaman-pembelajaran' name='pengalaman-pembelajaran' title='Pengalaman Pembelajaran' onChange={(e) => {}}/>
      <InputText placeholder="Materi Ajar" id='materi-ajar' name='materi-ajar' title='Materi Ajar' onChange={(e) => {}}/>
      <InputText placeholder="Waktu" id='waktu' name='waktu' title='Waktu' onChange={(e) => {}}/>
      <InputText placeholder="Alat, Bahan, Sumber Belajar" id='alat-bahan' name='alat-bahan' title='Alat, Bahan, Sumber Belajar' onChange={(e) => {}}/>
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
