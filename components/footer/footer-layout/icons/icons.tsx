import { FC, ReactElement } from 'react';

import Link from 'next/link';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from 'react-icons/fa';
import { FaYoutube } from 'react-icons/fa6';

export const FooterIcons: FC = (): ReactElement => {
  return (
    <div className="flex justify-between flex-wrap lg:flex-col gap-y-4 items-center text-center lg:items-start">
      <div className="text-lg text-neutral-800 flex gap-x-7">
        <FaFacebookF className="hover:text-version3-500 cursor-pointer transition-colors ease-in-out duration-300" />
        <FaTwitter className="hover:text-version3-500 cursor-pointer transition-colors ease-in-out duration-300" />
        <Link href="#">
          <FaLinkedinIn className="hover:text-version3-500 cursor-pointer transition-colors ease-in-out duration-300" />
        </Link>
        <Link href="#">
          <FaInstagram className="hover:text-version3-500 cursor-pointer transition-colors ease-in-out duration-300" />
        </Link>
        <Link href="#">
          <FaYoutube className="hover:text-version3-500 cursor-pointer transition-colors ease-in-out duration-300" />
        </Link>
      </div>
    </div>
  );
};
