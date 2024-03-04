import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { useDashboardData } from '../../../../hooks/dashboard/hook';
import { useGetLeaderboard } from '../../../../hooks/leaderboard/hook';
import { useProfile } from '../../../../hooks/profile/hook';
import { LeaderboardEverDone } from './ever-done';
import { LeaderboardNeverDone } from './never-done';
export const LeaderboardSection: FC = (): ReactElement => {
  const { getDashboardData } = useDashboardData();
  const { data: dataProfile } = useProfile();
  const myId = dataProfile?.data?.user?.id;

  const { data: dataLeaderboard } = useGetLeaderboard();
  const getRank = dataLeaderboard?.data;

  // Find the matching rank for the current user
  const matchingRank = getRank?.find((rank: any) => rank.student_id === myId);

  // Calculate the rank based on the index (add 1 to start from 1-based rank)

  return (
    <section className="w-full bg-white mb-10 px-8 py-7 rounded-md  shadow-md shadow-neutral-100">
      <section className="flex justify-between items-start mb-4">
        <div className="flex flex-col items-center">
          <Image
            width={80}
            height={80}
            src={'/icons/bigTrophyIcon.svg'}
            alt="papan skor"
          />
          <h1 className="text-xl text-neutral-900 font-bold ">Papan Skor</h1>
          <p className="text-sm font-semibold text-blue-base">Batch 1</p>

          {/* {matchingRank ? (
            <div className="gap-3">
              <h1 className="text-xl text-neutral-900 font-bold ">
                Papan Skor
              </h1>
              <p className="text-lg text-yellow-500 font-bold ">
                {matchingRank.author?.poin}
              </p>
              <p className="text-sm text-yellow-500">Poin Kamu</p>
            </div>
          ) : (
            <div className="gap-4">
              <h1 className="text-xl text-neutral-900 font-bold ">
                Papan Skor
              </h1>
              <p className="text-lg text-yellow-500 font-bold ">0</p>
              <p className="text-sm text-yellow-500">Poin Kamu</p>
            </div>
          )} */}
        </div>
        <div className="justify-start items-start text-center">
          {/* <Filter /> */}
          <span className="text-yellow-500 text-4xl font-bold">
            {matchingRank?.author?.poin}
          </span>
          <p className="text-sm text-yellow-500">Poin Kamu</p>
        </div>
      </section>
      {getDashboardData?.leaderboard !== null ? (
        <LeaderboardEverDone />
      ) : (
        <LeaderboardNeverDone />
      )}
    </section>
  );
};
