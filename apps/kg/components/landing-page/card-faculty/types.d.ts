import { StaticImageData } from "next/image";

export type TChoiceFacultyCardProps = {
  title: string;
  src: string | StaticImageData;
  major?: Array<string>;
};
