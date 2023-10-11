import React from "react";
import { FC } from "react";
import { useRecoilState } from "recoil";
import { useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, TextField, UploadField } from "@kampus-gratis/components/atoms";
import { validationAddFaculty } from "apps/kg-admin/config/validation/rencana-studi";
import { usePutFaculty } from "apps/kg-admin/hooks/rencana-studi/hook";
import { modalBerhasil, modalEdit } from "apps/kg-admin/recoil/atoms/rencana-studi";
import { TAddFacultyPayload, TFacultyItem } from "apps/kg-admin/types/rencatastudi";
import { useForm } from "react-hook-form";
import { z } from "zod";

interface ModalPopUpEditProps {
  facultyData: TFacultyItem;
}

export const ModalPopUpEdit: FC<ModalPopUpEditProps> = ({ facultyData }) => {
  const queryClient = useQueryClient();
  const [isModalEditOpen, setIsModalEditOpen] = useRecoilState(modalEdit);
  const [isModalBerhasilOpen, setIsModalBerhasilOpen] = useRecoilState(modalBerhasil);
  const { mutate } = usePutFaculty(String(facultyData.id));

  const { control, handleSubmit, formState: { isValid, errors }, reset } = useForm({
    resolver: zodResolver(validationAddFaculty),
    mode: "all",
    defaultValues: {
      faculty_name: facultyData.name,
      faculty_image: undefined, // Set to undefined initially
    },
  });

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData();
    formData.append('name', data.faculty_name);

    // Check if a new image was provided
    if (data.faculty_image) {
      formData.append('thumbnail', data.faculty_image[0]);
      setIsModalBerhasilOpen(true);
    }

    try {
      mutate(
        formData as unknown as TAddFacultyPayload,
        {
          onSuccess: () => {
            setIsModalEditOpen(false);
            queryClient.invalidateQueries(['get-faculty']);
            setIsModalBerhasilOpen(true);
          },
        }
      );
      setIsModalEditOpen(false);
    } catch (err) {
      console.log(err);
    }
  });

  return (
    <form action="" onSubmit={onSubmit}>
      <div className="flex flex-col items-center justify-center pb-4 px-4  w-[500px]">
        <div className="w-full pb-3 flex flex-col gap-y-4 font">
          <TextField
            label="Nama Fakultas"
            name="faculty_name"
            placeholder="Nama Fakultas"
            required
            variant="md"
            control={control}
            defaultValue={facultyData.name}
          />
          <UploadField
            name="faculty_image"
            variant="md"
            control={control}
            accepted=".jpg"
            label="Gambar"
          />
        </div>
        <div className="w-full"></div>
        <div className="flex pt-5 w-full justify-center">
          <Button
            type="submit"
            className="py-2.5 px-24 min-w-[122px] text-sm font-bold transition-colors ease-in-out relative z-10 rounded-md duration-300 flex items-center justify-center gap-2 bg-blue-base text-white hover:border-version2-300"
          >
            Tambah
          </Button>
        </div>
      </div>
    </form>
  );
};
