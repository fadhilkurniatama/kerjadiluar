import { StaticImageData } from 'next/image';

export type TChoiceTrainingCardProps = {
  title: string;
  tag?: string;
  src: string | StaticImageData;
  slug?: string;
  description: string[];
};
