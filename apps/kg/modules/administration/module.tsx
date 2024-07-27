import Link from 'next/link';
import { FC, ReactElement } from 'react';
import { FaGraduationCap } from 'react-icons/fa6';
import { IoCodeSlash } from 'react-icons/io5';

export const AdministrationModule: FC = (): ReactElement => {
  return (
    <div className="min-h-(calc(100vh-192px)) bg-white px-6 pt-2 md:px-14 lg:px-16">
      <div className=" max-w-[1440px] mx-auto">
        <h1 className="text-2xl font-bold text-neutral-900 text-center">
          Pilih Jenis Administrasi
        </h1>
        <div className="flex flex-col gap-4 justify-center mt-6 items-center">
          <ChoiceCard
            title="Administrasi Perkuliahan"
            description="Pilih administrasi untuk perkuliahan"
            icon={<FaGraduationCap size={28} />}
            href="/administrasi/perkuliahan"
          />
          <ChoiceCard
            title="Administrasi Bootcamp"
            description="Pilih administrasi untuk bootcamp"
            icon={<IoCodeSlash size={28} />}
            href="/administrasi/bootcamp"
          />
        </div>
      </div>
    </div>
  );
};

const ChoiceCard = ({
  title,
  description,
  icon,
  href,
}: {
  title: string;
  description: string;
  icon: ReactElement;
  href: string;
}) => {
  return (
    <Link href={href} className="w-full max-w-[568px]">
      <div className="flex items-center flex-col p-4 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-neutral-200 transition cursor-pointer group gap-2">
        <div className="flex-shrink-0">
          <div className="p-2 bg-gray-100 rounded-full">{icon}</div>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </Link>
  );
};
