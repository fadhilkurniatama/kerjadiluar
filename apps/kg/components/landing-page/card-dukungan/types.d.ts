import { StaticImageData } from 'next/image';

export type TChoiceDukunganCardProps = {
  title: string;

  src: string | StaticImageData;
  link: string;
  description: string[];
  quote: string;
  buttonText: string;
};
