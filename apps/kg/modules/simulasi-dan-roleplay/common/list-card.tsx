import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { TbRefresh } from 'react-icons/tb';

export default function ListCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={href}>
      <div className="border border-gray-300/70 rounded-lg py-4 px-6 flex items-center justify-between w-full shadow-md mb-4 cursor-pointer hover:shadow-lg hover:border-gray-400/50 transition-all">
        <div className="flex items-center gap-4">
          <Image
            src="/images/simulasi-dan-roleplay/card-icon.png"
            alt="Roleplay"
            width={25}
            height={25}
          />
          <div className="">
            <p className="font-bold">{title}</p>
            <p className="text-gray-500">{description}</p>
          </div>
        </div>
        <FaCheckCircle className="text-green-600 text-lg" />
      </div>
    </Link>
  );
}
