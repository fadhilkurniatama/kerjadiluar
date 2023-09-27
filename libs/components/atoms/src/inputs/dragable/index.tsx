'use client';

import { ReactElement, useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';
import { TUploadFieldProps } from './types';
import { FieldValues, useController } from 'react-hook-form';
import IconFile from './ic-file';

export const UploadDragbleField = <T extends FieldValues>(
  props: TUploadFieldProps<T>
): ReactElement => {
  const { field } = useController(props);
  const [type, setType] = useState('');
  const [getName, setName] = useState('');

  const onDrop = useCallback(
    (acceptedFiles: Array<File>) => {
      field.onChange(acceptedFiles[0]);
      setType(acceptedFiles[0]?.type);
      setName(acceptedFiles[0]?.name);
    },
    [field, setType]
  );

  // console.log('field', field);

  const { getRootProps, getInputProps } = useDropzone({ ...props, onDrop });
  const ACCEPTED_IMAGE_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/webp',
    'image/png',
  ];

  const ACCEPTED_VIDEO_TYPES = ['video/ogg', 'video/webm', 'video/mp4'];

  return (
    <div
      {...getRootProps(props)}
      className={`flex items-center min-h-[300px] bg-neutral-100 justify-center relative w-full p-2 border-2 rounded-lg border-neutral-300 ${props.className}`}
    >
      {type && getName && (
        <span
          onClick={() => {
            setType('');
            setName('');
            field.onChange(null);
          }}
          className="text-error-600 right-10 shadow-sm bg-white rounded-full p-4 w-[30px] h-[30px] items-center flex justify-center font-bold absolute top-10 cursor-pointer"
        >
          x
        </span>
      )}
      {field.value && ACCEPTED_IMAGE_TYPES.includes(type) ? (
        <Image
          src={URL.createObjectURL(field.value)}
          width={400}
          height={400}
          alt={'drag'}
        />
      ) : field.value && ACCEPTED_VIDEO_TYPES.includes(type) ? (
        <video
          width={400}
          controls
          height={400}
          src={URL.createObjectURL(field.value)}
        />
      ) : field.value && type === 'application/pdf' ? (
        <span className="text-black">{getName}</span>
      ) : (
        <label className="flex flex-col items-center w-full px-4 py-6 bg-[#F5F5F5] dark:bg-transparent rounded-lg cursor-pointer">
          <IconFile />
          <span className="mt-2 text-xs md:text-sm lg:text-sm text-center text-black font-semibold dark:text-white">
            Seret, taruh dan <span className="text-blue-base">pilih file</span>{' '}
            untuk mengunggah
          </span>
          <span className="flex justify-center items-center text-xs md:text-sm lg:text-sm mt-2 rounded-lg border overflow-hidden">
            <p className="bg-neutral-300 font-semibold p-3">Pilih File</p>
            <p className="px-5">Belum memilih tugas</p>
          </span>
          <input
            {...getInputProps(props)}
            {...props}
            onChange={(event) => {
              field.onChange(event.target.files);
            }}
            className="hidden"
            type="file"
          />
        </label>
      )}
    </div>
  );
};
