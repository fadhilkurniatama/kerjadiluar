import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function FeatureCard({
  src,
  alt,
  text,
  buttonText,
  href,
}: {
  src: string;
  alt: string;
  text: string;
  buttonText: string;
  href: string;
}) {
  return (
    <div className="w-full rounded-lg shadow-lg flex items-center flex-col py-6 text-center">
      <Image src={src} alt={alt} width={70} height={70} className="mb-6" />
      <p>{text}</p>
      <Link href={href}>
        <button className="px-6 py-2 bg-blue-500 text-white mt-4 rounded-md w-max">
          {buttonText}
        </button>
      </Link>
    </div>
  );
}
