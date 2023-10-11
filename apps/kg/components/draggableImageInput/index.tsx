'use client';

import { ReactElement, useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';
import { TDraggableImageInputProps } from './types';
import { FieldValues, useController } from 'react-hook-form';
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { IconFile } from './icon-file';

export const DraggableImageInput = <T extends FieldValues>(
  props: TDraggableImageInputProps<T>
): ReactElement => {
  const { field } = useController(props);
  const [files, setFiles] = useState<Array<File>>([]);
  const [type, setType] = useState<string>('');
  const [getNames, setNames] = useState<Array<string>>([]);
  const [getName, setName] = useState('');

  const onDrop = useCallback(
    (acceptedFiles: Array<File>) => {
      const newFiles = [...files, ...acceptedFiles];
      setFiles(newFiles);

      const newTypes = newFiles.map((file) => file.type);
      setType(newTypes.join(', '));

      const newNames = newFiles.map((file) => file.name);
      setNames(newNames);

      field.onChange(newFiles);
    },
    [field, files]
  );

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);

    const newTypes = newFiles.map((file) => file.type);
    setType(newTypes.join(', '));

    const newNames = newFiles.map((file) => file.name);
    setNames(newNames);

    field.onChange(newFiles);
  };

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
      className={`flex flex-wrap items-center bg-neutral-100 justify-center relative w-full p-2 border-2 rounded-lg border-neutral-300 hover:text-white ${props.className}`}
    >
      {/* {files.length > 0 && (
        <div
          onClick={() => {
            setFiles([]);
            setType('');
            setNames([]);
          }}
          className="absolute right-4 top-4 shadow-md rounded-full bg-white cursor-pointer"
        >
          <AiOutlineCloseCircle color="#e63a3a" size={30} />
        </div>
      )} */}
      {files.map((file, index) => (
        <div key={index} className="relative">
          {ACCEPTED_IMAGE_TYPES.includes(file.type) ? (
            // <Image
            //   src={URL.createObjectURL(file)}
            //   width={400}
            //   height={400}
            //   alt={'drag'}
            // />
            <div key={index} className="relative m-2">
              <div className="relative w-40 h-40 overflow-hidden rounded-lg">
                <Image
                  src={URL.createObjectURL(file)}
                  alt="Preview"
                  // className="object-cover w-full h-full"
                  fill={true}
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div
                onClick={() => removeFile(index)}
                className="absolute top-2 right-2 p-1 bg-white rounded-full cursor-pointer"
              >
                <AiOutlineCloseCircle color="#e63a3a" size={20} />
              </div>
            </div>
          ) : ACCEPTED_VIDEO_TYPES.includes(file.type) ? (
            <video
              width={400}
              controls
              height={400}
              src={URL.createObjectURL(file)}
            />
          ) : (
            <span className="text-black">{getNames[index]}</span>
          )}
        </div>
      ))}
      {files.length === 0 && (
        <label
          className={`flex flex-col items-center w-full px-4 py-6 bg-[#F5F5F5] dark:bg-transparent rounded-lg hover:text-white ${props.labelStyle}`}
        >
          <IconFile />
          <span className="mt-2 text-xs md:text-sm lg:text-sm text-center text-black font-semibold dark:text-white">
            Seret, taruh dan <span className="text-blue-base">pilih file</span>{' '}
            untuk mengunggah
          </span>
          <input
            {...getInputProps(props)}
            {...props}
            onChange={(event) => {
              const fileList = event.target.files;
              if (fileList) {
                const newFiles = Array.from(fileList);
                setFiles(newFiles);

                const newTypes = newFiles.map((file) => file.type);
                setType(newTypes.join(', '));

                const newNames = newFiles.map((file) => file.name);
                setNames(newNames);

                field.onChange(newFiles);
              }
            }}
            className="hidden"
            type="file"
            multiple // Enable multiple file selection
          />
        </label>
      )}
    </div>
  );
};
