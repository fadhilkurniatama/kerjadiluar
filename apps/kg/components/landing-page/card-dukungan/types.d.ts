import { StaticImageData } from 'next/image';

export type TChoiceDukunganCardProps = {
  title: string;
  src: string | StaticImageData;
  description: string[];
  buttonText: string;
};
