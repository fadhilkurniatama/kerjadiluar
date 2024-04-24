import { TSubject } from '@kampus-gratis/apps/kg/types/rencana-studi';
import Link from 'next/link';
import { BsGlobe } from 'react-icons/bs';
import { IoIosBriefcase, IoIosColorPalette } from 'react-icons/io';
import { IoGameController } from 'react-icons/io5';
import { LuBrainCircuit } from 'react-icons/lu';
import { TbUserDollar } from 'react-icons/tb';

export function Tabs({
  activeTab,
  setActiveTab,
  title,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  title: string;
}) {
  return (
    <li>
      <button
        className={`inline-flex items-center px-4 py-3 rounded-lg w-full dark:bg-gray-800 dark:text-gray-400 shadow-sm ${
          activeTab === title
            ? 'text-white bg-blue-base'
            : 'hover:text-gray-900 bg-gray-50 hover:bg-gray-100'
        }`}
        onClick={() => setActiveTab(title)}
      >
        {title === 'Bisnis Keberlanjutan' ? (
          <IoIosBriefcase className="text-2xl me-2" />
        ) : title === 'Pembiayaan dan Optimalisasi Bisnis' ? (
          <TbUserDollar className="text-2xl me-2" />
        ) : title === 'Teknologi Virtual Reality & Game' ? (
          <IoGameController className="text-2xl me-2" />
        ) : title === 'Teknologi Internet of Things & Cyber Security' ? (
          <BsGlobe className="text-2xl me-2" />
        ) : title === 'Desain Digital' ? (
          <IoIosColorPalette className="text-2xl me-2" />
        ) : (
          <LuBrainCircuit className="text-2xl me-2" />
        )}
        <p className="text-start">{title}</p>
      </button>
    </li>
  );
}

export function TabsContent({
  activeTab,
  title,
  data,
}: {
  activeTab: string;
  title: string;
  data: TSubject[];
}) {
  const filteredData = data.filter((subject) => subject.major_name === title);

  return (
    <div
      className={`${
        activeTab === title ? 'block' : 'hidden'
      } px-4 py-2 bg-gray-50 text-medium text-gray-500 dark:bg-gray-800 rounded-lg w-full`}
    >
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <ul className="flex-column text-sm font-medium md:me-4 mb-4 md:mb-0">
        {filteredData.map((subject) => (
          <li
            className="px-4 py-2 rounded-md dark:bg-gray-700 mb-2 cursor-pointer transition-colors duration-200 ease-in-out bg-gray-100 hover:bg-gray-200"
            key={subject.slug}
          >
            <Link href={`#${subject.slug}`}>
              <span className="">{subject.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
