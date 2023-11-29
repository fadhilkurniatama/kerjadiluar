import Image from 'next/image';
import { TSubject } from '../../../types/rencana-studi';
import React, { FC } from 'react';
import Link from 'next/link';
import { useSetRecoilState } from 'recoil';
import { thumbnailDetail } from '../detail-rencana-studi/store';

export const StudiCard: FC<{ subject: TSubject }> = ({ subject }) => {
  const setSelectedThumbnail = useSetRecoilState(thumbnailDetail);
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow  flex flex-col justify-between">
      <Image
        src={subject.thumbnail}
        alt=""
        width={0}
        height={0}
        sizes="100vh"
        style={{
          width: 'auto',
          minWidth: '100%',
          height: '150px',
          objectFit: 'cover',
        }}
        className="rounded-t-lg"
      />
      <div className="p-5 h-full flex flex-col justify-between">
        <div>
          <span className="border border-gray-400 text-xs font-medium me-2 px-2.5 py-0.5 rounded-md w-fit">
            Semester {subject.semester}
          </span>

          <h5 className="my-2 text-xl font-bold tracking-tight text-gray-900">
            {subject.name}
          </h5>
          <p className="mb-3 font-normal text-sm text-gray-700 ">
            Fakultas {subject.major_name}
          </p>
        </div>

        <div>
          <Link
            href={`/rencana-studi/detail-rencana-studi/${subject.id}`}
            onClick={() => setSelectedThumbnail(subject.thumbnail)}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-primary-500 rounded-lg hover:bg-primary-600 focus:ring-4 focus:outline-none focus:ring-blue-300 "
          >
            Selengkapnya
          </Link>
        </div>
      </div>
    </div>
  );
};
