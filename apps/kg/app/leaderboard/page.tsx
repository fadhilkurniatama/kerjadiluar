'use client';
import { LeaderBoardModules } from '../../modules/leaderboard/module';

import { BaseLayout } from '../../components/layouts/base/section';
import { NextPage } from 'next';
import { ReactElement } from 'react';

const LeaderboardPage: NextPage = (): ReactElement => {
  return (
    <div>
      <LeaderBoardModules />
    </div>
  );
};

export default LeaderboardPage;
