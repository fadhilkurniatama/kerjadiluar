import { StaticImageData } from 'next/image';

export type TChoiceTestimonyCardProps = {
  name: string;
  job: string;
  country: string;
  desc: string;
  src: string | StaticImageData;
  isActive?: boolean;
};
