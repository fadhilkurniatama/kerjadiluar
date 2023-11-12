import Image from 'next/image';
import Avatar from '../assets/avatar.svg';
import React, { FC, Fragment, ReactElement, useState } from 'react';
import {
  usePopupProfilLeaderboard,
  usePopupGetUser,
  useFilteredData,
} from '../../../hooks/leaderboard/hook';
import { Pagination } from '@kampus-gratis/components/molecules';

import PopupProfil from '../components/popup-profil';

interface RankingBottomProps {
  currentPage: number;
  itemsPerPage: number;
}

export const RankingSection: FC<RankingBottomProps> = ({
  currentPage,
  itemsPerPage,
}): ReactElement => {
  const { setPopupLeaderboardStatus, getPopupLeaderboardStatus } =
    usePopupProfilLeaderboard();
  const { setPopupUser, getPopupUser } = usePopupGetUser();
  const { getFilteredData } = useFilteredData();
  const getRank = getFilteredData?.data;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  return (
    <div className="relative lg:-top-56 md:-top-44 -top-36 ">
      {Array.isArray(getRank) &&
        [...getRank]
          ?.sort((a: any, b: any) => {
            return b?.author?.poin - a?.author?.poin;
          })
          .slice(startIndex, endIndex)
          .map((x: any, index: any) => {
            const rowNumber = index + 1 + (currentPage - 1) * itemsPerPage;
            return (
              index >= 3 && (
                <Fragment key={index}>
                  <div>
                    <div className="flex flex-column md:flex-row lg:flex-row lg:px-[56px] px-3 mt-[15px] ">
                      <div className="w-full bg-white flex justify-between dark:border-b-[#222529] border-b-[#F5F5F5] border-b-2 px-[20px] rounded-[8px]">
                        <div className="flex items-center md:gap-[30px] gap-5 lg:gap-[30px] p-2">
                          <h1 className="font-[600] lg:text-[16px] text-[20px]">
                            {rowNumber}
                          </h1>
                          <Image
                            src={
                              x?.author?.avatar === null
                                ? Avatar
                                : x?.author?.avatar
                            }
                            width={0}
                            height={0}
                            sizes={'100vw'}
                            alt="avatar"
                            className="w-[56px] h-[56px] rounded-full overflow-hidden cursor-pointer object-cover"
                            onClick={() => {
                              setPopupUser(x);
                              setPopupLeaderboardStatus(true);
                            }}
                          />
                          <div className="flex flex-col">
                            <h1 className="font-[600] lg:text-[18px] text-[12px]">
                              {x.author?.full_name}
                            </h1>
                            <h1 className="font-[600] lg:text-[18px] text-[12px] ">
                              Prodi
                            </h1>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <h1 className="font-[600] lg:text-[16px] text-[12px] text-primary-600">
                            {x?.author?.poin === null ? '0' : x?.author?.poin}{' '}
                            Poin
                          </h1>
                        </div>
                      </div>
                    </div>
                  </div>
                  <PopupProfil
                    onClose={() => {
                      setPopupLeaderboardStatus(false);
                    }}
                    lookup={getPopupLeaderboardStatus}
                    widthModal="!max-w-[748px]"
                    {...getPopupUser}
                  />
                </Fragment>
              )
            );
          })}
    </div>
  );
};
