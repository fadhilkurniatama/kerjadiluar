import { FC, ReactElement } from 'react';

import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from 'react-icons/fa';
import gplay from '../../assets/footerGPlay.svg';
import Image from 'next/image';
import Link from 'next/link';

export const FooterIcons: FC = (): ReactElement => {
  return (
    <div className="flex justify-between flex-wrap lg:flex-col gap-y-4 items-center text-center lg:items-start">
      <div className="text-lg text-neutral-800 flex gap-x-7">
        <FaFacebookF className="hover:text-version3-500 cursor-pointer transition-colors ease-in-out duration-300" />
        <FaTwitter className="hover:text-version3-500 cursor-pointer transition-colors ease-in-out duration-300" />
        <Link href="https://www.linkedin.com/company/kampus-gratis/?trk=ppro_cprof&originalSubdomain=id">
          <FaLinkedinIn className="hover:text-version3-500 cursor-pointer transition-colors ease-in-out duration-300" />
        </Link>
        <Link href="https://www.instagram.com/kampus.gratis/">
          <FaInstagram className="hover:text-version3-500 cursor-pointer transition-colors ease-in-out duration-300" />
        </Link>
      </div>
      <Image
        src={gplay}
        alt="goolePlay-view"
        className=" w-[160px] -m-2"
        height={100}
        width={100}
        loading="eager"
      />
    </div>
  );
};
