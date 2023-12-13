import { z } from 'zod';

export const validationSchemaPrivateInformation = z.object({
  full_name: z.string().min(1, { message: 'Nama lengkap harus diisi' }),
  identity_number: z.string().min(1, { message: 'Nomor KTP harus diisi' }),
  gender: z.string().min(1, { message: 'Jenis kelamin harus diisi' }),
  phone_number: z.string().max(13).min(11, {
    message: 'Nomor handphone harus diisi',
  }),
  birthdate: z.string().min(1, { message: 'Tanggal lahir harus diisi' }),
  birthplace: z.string().min(1, { message: 'Tempat lahir harus diisi' }),
  address: z.string().min(1, { message: ' Alamat harus diisi' }),
  last_education: z
    .string()
    .min(1, { message: ' Pendidikan terakhir harus diisi' }),
  nim: z.string().optional(),
  university: z.string().optional(),
  major: z.string().optional(),
  semester: z.number().optional(),
  province: z.string().min(1, { message: 'Provinsi harus diisi' }),
  province_id: z.string().min(1, { message: 'Provinsi harus diisi' }),
  regency: z.string().min(1, { message: 'Kota harus diisi' }),
  regency_id: z.string().min(1, { message: 'Kota harus diisi' }),
  district: z.string().min(1, { message: 'Kecamatan harus diisi' }),
  district_id: z.string().min(1, { message: 'Kecamatan harus diisi' }),
  village: z.string().min(1, { message: 'Kelurahan harus diisi' }),
  village_id: z.string().min(1, { message: 'Kelurahan harus diisi' }),
  postal_code: z.string().min(1, { message: 'Kode pos harus diisi' }),
});

export const validationSchemaJobsInformation = z.object({
  father_name: z.string().min(1, { message: 'Nama ayah harus diisi' }),
  father_occupation: z
    .string()
    .min(1, { message: 'Pekerjaan ayah harus diisi' }),
  father_salary: z.string().min(1, { message: 'Penghasilan ayah harus diisi' }),
  mother_name: z.string().min(1, { message: 'Nama ibu harus diisi' }),
  mother_occupation: z
    .string()
    .min(1, { message: 'Pekerjaan ibu harus diisi' }),
  mother_salary: z.string().min(1, { message: 'Penghasilan ibu harus diisi' }),
  self_salary: z
    .string()
    .min(1, { message: 'Penghasilan sendiri harus diisi' }),
  live_with: z.string().min(1, { message: 'Tinggal dengan harus diisi' }),
  tuition_payer: z.string().min(1, { message: 'Biaya kuliah harus diisi' }),
  self_occupation: z
    .string()
    .min(1, { message: 'Pekerjaan sendiri harus diisi' }),
});

const MAX_FILE_SIZE = 2000000;
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'application/pdf',
];
const ACCEPTED_PDF_TYPES = ['application/pdf'];

export const validationSchemaFileInformation = z.object({
  id_card: z
    .any()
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
    ),
  diploma_certificate: z
    .any()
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
      (files: File[]) => ACCEPTED_PDF_TYPES.includes(files?.[0].type),
      'hanya menerima .pdf'
    ),
  family_card: z
    .any()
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
    ),
  photo: z
    .any()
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
    ),
  transcript: z
    .any()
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
      (files: File[]) => ACCEPTED_PDF_TYPES.includes(files?.[0].type),
      'hanya menerima .pdf'
    ),
  letter_of_recommendation: z
    .any()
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
      (files: File[]) => ACCEPTED_PDF_TYPES.includes(files?.[0].type),
      'hanya menerima .pdf'
    ),
});
