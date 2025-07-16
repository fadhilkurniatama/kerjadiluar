import { FC, ReactElement } from 'react';
import { TChoiceDukunganCardProps } from './types';
import { FileText } from 'lucide-react';

export const ChoiceDukunganCard: FC<TChoiceDukunganCardProps> = (
  props
): ReactElement => {
  return (
    <div className="flex flex-col justify-between h-full rounded-lg shadow-md bg-white hover:translate-y-[-10px] overflow-hidden transition-all">
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-center gap-2">
          <FileText size={40} className="text-primary" />
          <h1 className="text-crimson-base font-bold text-[17px]">
            {props.title}
          </h1>
        </div>
        <hr className="border-t border-neutral-600 mt-5" />

        {/* List poin deskripsi */}
        <ul className="list-none ml-1 text-[15px] text-gray-700 space-y-2">
          {props.description.map((desc, idx) => (
            <li key={idx} className="relative pl-6">
              <span className="absolute left-0 text-red-base text-lg">✔</span>
              <span className="font-medium">{desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
