import { z } from 'zod';

const MAX_FILE_SIZE = 2000000;
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'application/pdf',
];
const ACCEPTED_PDF_TYPES = ['application/pdf'];

export const validationAddFaculty = z.object({
  faculty_name: z.string().min(1, { message: 'Nama Lengkap Harus Diisi' }),
  faculty_image: z.any()
    .refine(
      (files: File[]) => files !== undefined && files?.length >= 1,
      'Harus ada file yang di upload.'
    )
    .refine(
      (files: File[]) =>
        files !== undefined && files?.[0]?.size <= MAX_FILE_SIZE,
      'Ukuran maksimun adalah 2mb.'
    )
    .refine(
      (files: File[]) => ACCEPTED_IMAGE_TYPES.includes(files?.[0].type),
      'hanya menerima .jpg, .jpeg, dan .png.'
    ).optional(),
});

export const validationAddMajor = z.object({
  name: z.string().min(1, { message: 'Nama Program Studi Harus Diisi' }),
  degree: z.string().min(1, { message: 'Nama Gelar Harus Diisi' }),
  description: z.string().min(1, { message: 'Deskripsi Harus Diisi' }),
  thumbnail: z.any()
    .refine(
      (files: File[]) => files !== undefined && files?.length >= 1,
      'Harus ada file yang di upload.'
    )
    .refine(
      (files: File[]) =>
        files !== undefined && files?.[0]?.size <= MAX_FILE_SIZE,
      'Ukuran maksimun adalah 2mb.'
    )
    .refine(
      (files: File[]) => ACCEPTED_IMAGE_TYPES.includes(files?.[0].type),
      'hanya menerima .jpg, .jpeg, dan .png.'
    ).optional(),
});


export const validationUpdateMajor = z.object({
  name: z.string().min(1, { message: 'Nama Program Studi Harus Diisi' }),
  major_head_name: z.string().min(1, { message: 'Nama Kaprodi Harus Diisi' }),
  degree: z.string().min(1, { message: 'Nama Gelar Harus Diisi' }),
  description: z.string().min(1, { message: 'Deskripsi Harus Diisi' }),
  thumbnail: z.any()
    .refine(
      (files: File[]) => files !== undefined && files?.length >= 1,
      'Harus ada file yang di upload.'
    )
    .refine(
      (files: File[]) =>
        files !== undefined && files?.[0]?.size <= MAX_FILE_SIZE,
      'Ukuran maksimun adalah 2mb.'
    )
    .refine(
      (files: File[]) => ACCEPTED_IMAGE_TYPES.includes(files?.[0].type),
      'hanya menerima .jpg, .jpeg, dan .png.'
    ).optional(),
});