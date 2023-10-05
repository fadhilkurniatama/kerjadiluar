import { FC, ReactElement } from 'react';
import { useDashboardData } from '../../../../../hooks/dashboard/hook';
import Image from 'next/image';
import { Button } from '@kampus-gratis/components/atoms';
import Link from 'next/link';
export const LeaderboardEverDone: FC = (): ReactElement => {
  const { getDashboardData } = useDashboardData();
  const leaderBoards = getDashboardData?.leaderboard;

  return (
    <>
      <section className="mb-6 ">
        {leaderBoards?.map((leaderBoard, index) => (
          <div
            key={index}
            className="flex bg-white hover:bg-neutral-100 transition-colors ease-in-out duration-300 cursor-pointer gap-2 items-center border-t-2 border-neutral-200 border-dashed pt-4 pb-3"
          >
            {index === 0 ? (
              <Image
                height={36}
                width={36}
                src={'/icons/medal1Icon.svg'}
                alt="firstplace"
                style={{
                  width: '36px',
                  height: '36px',
                }}
              />
            ) : index === 1 ? (
              <Image
                height={36}
                width={36}
                src={'/icons/medal2Icon.svg'}
                alt="secondPlace"
                style={{
                  width: '36px',
                  height: '36px',
                }}
              />
            ) : index === 2 ? (
              <Image
                height={36}
                width={36}
                src={'/icons/medal3Icon.svg'}
                alt="thirdPlace"
                style={{
                  width: '36px',
                  height: '36px',
                }}
              />
            ) : (
              <p className="w-9 text-center text-xl">{index + 1}</p>
            )}
            <div>
              <h1 className="text-neutral-900 font-bold text-sm">
                {leaderBoard.author.user_name}
              </h1>
              <p className="text-primary-600 text-xs">
                {leaderBoard.author.poin} Poin
              </p>
            </div>
          </div>
        ))}
      </section>
      <Link
        href="/leaderboard"
        className="border-2 border-yellow-500 w-full flex items-center justify-center text-sm text-yellow-500 py-2 rounded-md shadow-sm cursor-pointer bg-white hover:bg-yellow-100 hover:text-yellow-600 hover:border-yellow-500 transition-all ease-in-out duration-300 hover:shadow-md"
      >
        Lihat Semua
      </Link>
    </>
  );
};
