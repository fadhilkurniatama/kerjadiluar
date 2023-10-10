import { z } from 'zod';

const MAX_FILE_SIZE = 3000000;
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/webp'];
export const validationAddArticle = z.object({
  title: z.string().min(1, { message: 'Judul Harus Diisi' }),
  tags: z.string().min(1, { message: 'Tag harus diisi' }),
  penulis: z.string().min(1, { message: 'Penulis Harus Diisi' }),
  blog_image: z
    .any()
    .refine(
      (files: File[]) => files !== undefined && files?.length >= 1,
      'Harus ada file yang di upload.'
    )
    .refine(
      (files: File[]) =>
        files !== undefined && files?.[0]?.size <= MAX_FILE_SIZE,
      'Ukuran maksimun adalah 3mb.'
    )
    .refine(
      (files: File[]) => ACCEPTED_IMAGE_TYPES.includes(files?.[0].type),
      'hanya menerima .jpg, .jpeg, dan .webp.'
    ),
  desc: z.string().min(1, { message: 'Deskripsi Harus Diisi' }),
});
