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
  major_name: z.string().min(1, { message: 'Nama Lengkap Harus Diisi' }),
  degree_name: z.string().min(1, { message: 'Nama Lengkap Harus Diisi' }),
  description: z.string().min(1, { message: 'Nama Lengkap Harus Diisi' }),
  major_image: z.any()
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
