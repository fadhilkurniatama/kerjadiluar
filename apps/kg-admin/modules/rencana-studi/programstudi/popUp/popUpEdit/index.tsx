'use client';

import React, { FC, useEffect, useState } from 'react';

import { useRecoilState } from 'recoil';

import {
  Button,
  LoadingSpinner,
  SelectField,
  TextField,
  UploadField,
} from '@kampus-gratis/components/atoms';
import { useForm } from 'react-hook-form';
import Dropdown from 'apps/kg-admin/components/dropdown/Dropdown';
import { useUser } from 'apps/kg-admin/hooks/user/hook';
import { IconArrowDown } from 'apps/kg-admin/components/icons/ic-arrow-down';
import {
  useGetFaculty,
  usePostMajor,
  usePutMajor,
} from 'apps/kg-admin/hooks/rencana-studi/hook';
import { useQueryClient } from '@tanstack/react-query';
import { TAddMajorPayload, TMajorItem, TUpdateMajorPayload } from 'apps/kg-admin/types/rencatastudi';
import { validationUpdateMajor } from 'apps/kg-admin/config/validation/rencana-studi';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  modalBerhasil,
  modalEdit,
  modalOpenState,
} from 'apps/kg-admin/recoil/atoms/rencana-studi';
import InputText from 'apps/kg-admin/components/input/text/InputText';

interface ModalPopUpEditProps {
    majorData: TMajorItem;
  }

export const ModalEditProdi:FC<ModalPopUpEditProps> = ({majorData}) => {

  console.log(majorData);


  const queryClient = useQueryClient();

  const defaultPlaceholder = 'Nama Kaprodi';
  const defaultDataOptions = ['Nama Kaprodi'];

  const [isModalOpen, setIsModalOpen] = useRecoilState(modalOpenState);
  const [isModalBerhasilOpen, setIsModalBerhasilOpen] =
    useRecoilState(modalBerhasil);
  const [isModalEditOpen, setIsModalEditOpen] = useRecoilState(modalEdit);
  const { data: userData } = useUser();
  const { mutate } = usePutMajor(majorData.id);
  type ValidationSchema = z.infer<typeof validationUpdateMajor>;

  const teacherAll = userData?.data?.users
    ?.filter((item) => item.role.toLowerCase() === 'teacher') // Filter hanya role teacher
    .map((item) => item);

  const teacherData = teacherAll || [];


  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationUpdateMajor),
    mode: 'all',
    defaultValues: {
      name: '',
      degree: '',
      description: '',
      thumbnail: undefined,
    },
  });

  useEffect(() => {
    reset(majorData);
  }, [reset, majorData]);


  const onSubmit = handleSubmit((data) => {
    const formData = new FormData();
    const selectedTeacher = teacherData.find((teacher) => teacher.full_name === data.major_head_name);
    if (selectedTeacher) {
        const teacherId = selectedTeacher.id;
        formData.append('faculty_id', majorData.faculty_id);
        formData.append('name', data.name);
            formData.append('degree', data.degree);
            formData.append('major_head_id', teacherId.toString());
            formData.append('description', data.description);
            if (data.thumbnail) {
              formData.append(`thumbnail`, data.thumbnail[0]);
            }
      }
      try {
        console.log(data);
        
        mutate(
          formData as unknown as TUpdateMajorPayload,
          {
            onSuccess: () => {
              setIsModalEditOpen(false);
              setIsModalBerhasilOpen(true);
              queryClient.invalidateQueries(['get-major']);
            },
          }
        );
    
        // Invalidasi query di luar try-catch
        queryClient.invalidateQueries(['get-major']);
      } catch (err) {
        console.log(err);
      }
  })

const options = teacherData.map((teacher) => ({
    value: teacher.full_name,
    label: teacher.full_name,
  }));

  return (
    <div className="flex flex-col items-center justify-center pb-4 px-4  w-[500px]">
      <form action="" onSubmit={onSubmit}>
        <div className="w-full pb-3 flex flex-col gap-y-4 font">
          <TextField
            label="Nama Program Studi"
            name="name"
            placeholder={'Nama Program'}
            required
            variant="md"
      
            control={control}
            status={errors.name ? 'error' : 'none'}
            message={errors.name?.message}
          />
          <TextField
            label="Degree"
            name="degree"
            placeholder={'Degree'}
            required
            variant="md"
       
            control={control}
            status={errors.degree ? 'error' : 'none'}
            message={errors.degree?.message}
          />

            <SelectField
            name='major_head_name'
            label='Nama Kaprodi'
            placeholder={"Nama Kaprodi"}
            options={options}
            variant='md'
            control={control}
            required={true}
            error={errors.major_head_name?.message}
            />

            {/* <Dropdown
              dataOptions={teacherData.map((teacher) => teacher.full_name)}
              placeholder="Nama Kaprodi"
            //   onChange={handleDropdownChange}
            onChange={(e) => {
                
            }}
              reverse={false}
              textCentre={false}
              icons={<IconArrowDown />}
              shadow={false}
              bold={false}
            /> */}
            {/* <TextField
            label="ID Fakultas"
            name="faculty_id"
            placeholder={'ID Fakultas'}
            required
            variant="md"
            control={control}
            defaultValue={facultyId}
            status={errors.faculty_name ? 'error' : 'none'}
            message={errors.faculty_name?.message}
          /> */}

          <TextField
            label="Deskripsi"
            name="description"
            placeholder={'Deskripsi'}
            required
            variant="md"
            control={control}
            status={errors.description ? 'error' : 'none'}
            message={errors.description?.message}
            
          />
          {/* <InputText
            id="faculty_id"
            name="faculty_id"
            placeholder="ID Fakultas"
            title="ID Fakultas"
 
          /> */}
          {/* <InputText
            id="teacher_id"
            name="teacher_id"
            placeholder="ID Guru"
            title="ID Guru"
            
          /> */}
          {/* <TextField
            label="ID Fakultas"
            name="faculty_id"
            placeholder={'ID Fakultas'}
            required
            variant="md"
            control={control}
            defaultValue={facultyId}
            status={errors.faculty_name ? 'error' : 'none'}
            message={errors.faculty_name?.message}
          /> */}
          <UploadField
            name="thumbnail"
            variant="md"
            control={control}
            accepted=".jpg"
            label="Gambar"
            required={false}
            message={errors?.thumbnail?.message?.toString()}
            status={errors.thumbnail ? 'error' : 'none'}
          />
        </div>
        <div className="w-full"></div>
        <div className="flex pt-5 w-full justify-center">
          <Button
            type="submit"
            className="py-2.5 px-24    min-w-[122px] text-sm font-bold transition-colors ease-in-out relative z-10 rounded-md duration-300  flex items-center justify-center gap-2 bg-blue-base text-white hover:border-version2-300 "
            // onClick={() => {
            //   setIsModalOpen(false)
            //   setIsModalBerhasilOpen(true);
            // }}
          >
            Tambah
          </Button>
        </div>
      </form>
    </div>
  );
};
