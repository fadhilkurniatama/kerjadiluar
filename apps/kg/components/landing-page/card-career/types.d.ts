import { StaticImageData } from 'next/image';

export type TChoiceCareerCardProps = {
  title: string;
  salary: string;
  companyLogo: string | StaticImageData;
  company: string;
  location: string;
  requirements: string[];
  tags: string[];
  postedTime: string;
};
