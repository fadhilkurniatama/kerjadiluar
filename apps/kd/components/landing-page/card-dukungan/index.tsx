import { FC, ReactElement, useId, useState } from 'react';
import { TChoiceDukunganCardProps } from './types';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';
import Image from 'next/image';

export const ChoiceDukunganCard: FC<TChoiceDukunganCardProps> = (
  props
): ReactElement => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = props.isOpen ?? internalOpen;
  const toggle = () =>
    props.onToggle ? props.onToggle() : setInternalOpen((v) => !v);
  const uid = useId();
  const slug = props.title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
  const panelId = `${slug}-${uid}`;

  return (
    <div
      className={[
        'flex flex-col justify-between rounded-lg shadow-md overflow-hidden transition-all',
        open ? 'bg-white ring-1 ring-neutral-200' : 'bg-white',
        'hover:translate-y-[-10px]',
      ].join(' ')}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex items-center justify-between w-full gap-4 p-6 text-left"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex w-10 h-10 items-center justify-center shrink-0">
            <FileText className="w-8 h-8 text-primary" />
          </span>
          <h1 className="text-crimson-base font-bold text-[17px] leading-tight">
            {props.title}
          </h1>
        </div>
        <span className="shrink-0 text-neutral-700 inline-flex w-6 h-6 items-center justify-center">
          {open ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}{' '}
        </span>
      </button>
      {open && <hr className="border-t border-neutral-600 mx-6" />}
      <div
        id={panelId}
        className={[
          'grid transition-all duration-300 ease-in-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        ].join(' ')}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-3 p-6 pt-4">
            {props.description.map((desc, idx) => (
              <li
                key={idx}
                className="flex items-center gap-3 text-[15px] text-black tracking-normal"
              >
                <span className="inline-flex w-10 h-10 items-center justify-center shrink-0">
                  <Image
                    src={desc.icon}
                    alt={`arrow-${idx}`}
                    width={40}
                    height={40}
                    className="w-8 h-8 object-contain"
                  />
                </span>
                <div className="h-8 w-px bg-gray-400"></div>
                <span className="font-medium">{desc.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
