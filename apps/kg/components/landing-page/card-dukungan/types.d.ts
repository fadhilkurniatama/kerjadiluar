import { StaticImageData } from 'next/image';

export type TDescriptionItem = {
  text: string;
  icon: string | StaticImageData;
};

export type TChoiceDukunganCardProps = {
  title: string;
  link: string;
  description: TDescriptionItem[];
  buttonText: string;
  isOpen?: boolean;
  onToggle?: () => void;
};
