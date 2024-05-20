import Image from 'next/image';
import { useState } from 'react';
import DetailBootcampModal from '../detail-modal';

interface CardBootcampProps {
  id?: string;
  name: string;
  level: number;
  thumbnail: string;
  is_taken?: boolean;
  is_available?: boolean;
  start_at?: string;
  description?: string;
  brochure?: string;
  total_session?: number;
  slug?: string;
}

export default function CardBootcamp({
  id,
  level,
  name,
  thumbnail,
  is_taken,
  is_available,
  start_at,
  description,
  brochure,
  total_session,
  slug,
}: CardBootcampProps) {
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  return (
    <>
      <div
        className="border rounded-xl shadow-lg flex flex-col justify-between relative h-max cursor-pointer"
        id={slug}
        onClick={() => setIsDetailModalOpen(!isDetailModalOpen)}
      >
        <div className="relative w-full px-4 flex justify-between items-center gap-2 h-[120px]">
          <Image
            src={thumbnail}
            loading="lazy"
            alt=""
            width={0}
            height={0}
            sizes="100vh"
            style={{
              width: 'auto',
              minWidth: '100%',
              height: '120px',
              objectFit: 'cover',
            }}
            className="rounded-lg absolute top-0 left-0 brightness-50"
          />
          <h5
            className="text-lg font-bold tracking-tight text-white z-10 line-clamp-2 underline underline-offset-1 drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]
"
          >
            {name}
          </h5>
          <div
            className={`text-white px-2 py-1 text-[10px] rounded-md font-semibold z-10
        ${
          level === 1
            ? 'bg-blue-500'
            : level === 2
            ? 'bg-green-500'
            : 'bg-rose-500'
        }
        `}
          >
            <span>
              {level === 1
                ? ' Basic'
                : level === 2
                ? ' Intermediate'
                : ' Advance'}
            </span>
          </div>
        </div>
      </div>
      <DetailBootcampModal
        id={id}
        isOpen={isDetailModalOpen}
        setIsOpen={setIsDetailModalOpen}
        name={name}
        description={description}
        thumbnail={thumbnail}
        level={level}
        start_at={start_at}
        is_taken={is_taken}
        is_available={is_available}
        total_session={total_session}
        brochure={brochure}
      />
    </>
  );
}
