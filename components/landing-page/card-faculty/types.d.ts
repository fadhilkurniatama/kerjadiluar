import { LucideIcon } from 'lucide-react';
import { StaticImageData } from 'next/image';

// Props untuk tiap kartu pilihan program bahasa
export type TChoiceFacultyCardProps = {
  icon: LucideIcon;
  title: string;
  src: string | StaticImageData;
  major?: Array<string>;
  subtitle?: string;
  description?: string;
  highlights?: string[];
  target?: string;
  ctaLabel1?: string;
  ctaLabel2?: string;
};

// Key bahasa yang tersedia untuk filter
export type TProgramLanguageKey = 'jepang' | 'korea';

// Konten program per bahasa (deskripsi utama dan daftar card)
export type TProgramLanguageContent = {
  descriptionMain: string;
  cards: TChoiceFacultyCardProps[];
};

// Objek utama untuk semua program bahasa
export type TContentCardFaculty = Record<
  TProgramLanguageKey,
  TProgramLanguageContent
>;

// export type TChoiceFacultyCardProps = {
//   icon: LucideIcon;
//   title: string;
//   src: string | StaticImageData;
//   major?: Array<string>;
//   subtitle?: string;
//   description?: string;
//   highlights?: string[];
//   target?: string;
//   ctaLabel1?: string;
//   ctaLabel2?: string;
// };

// export type TChoiceFacultyCardProps = {
//   icon: LucideIcon
//   title: string;
//   src: string | StaticImageData;
//   major?: Array<string>;
// };
