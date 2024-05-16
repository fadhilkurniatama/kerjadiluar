import Image from 'next/image';
import Link from 'next/link';
import { IoPersonOutline } from 'react-icons/io5';

export default function CardList({
  href,
  badgeColor,
  badgeText,
  title,
  type,
}: {
  href: string;
  badgeColor: string;
  badgeText: string;
  title: string;
  type?: string;
}) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden relative border">
      <div
        className={`absolute top-2 left-3  text-white px-2 py-1 rounded-lg ${badgeColor}`}
      >
        <p className="text-xs">{badgeText}</p>
      </div>
      <Image
        className="w-full h-40 object-cover object-center"
        width={300}
        height={150}
        src="/images/card-image.png"
        alt="avatar"
      />
      <div className="p-4 space-y-4">
        <div className="flex gap-2 items-center">
          <p className="rounded-lg bg-warning-500 text-white px-2 py-1 text-xs">
            50%
          </p>
          <p className="text-orange-base font-semibold">Rp 250.000</p>
          <p className="line-through text-gray-400">Rp 300.000</p>
        </div>
        <p className="text-xl font-semibold text-black">{title}</p>
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <IoPersonOutline />
          <p className="">Rizki Pratama</p>
        </div>
        <div className="flex gap-2 text-sm items-center">
          <Link href={href} className="w-full">
            <button className="px-2 py-2 rounded-md border w-full border-blue-base text-blue-base text-xs">
              {type === 'uji-kompetensi' ? (
                <Image
                  src="/images/bnsp.png"
                  className="mx-auto"
                  width={42}
                  height={42}
                  alt="eye"
                />
              ) : (
                'Lihat Detail'
              )}
            </button>
          </Link>
          <Link href={href} className="w-full">
            <button className="px-4 py-2 rounded-md bg-blue-base text-white w-full">
              Daftar
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
