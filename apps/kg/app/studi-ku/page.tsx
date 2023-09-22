import { NextPage } from 'next';
import { ReactElement } from 'react';
import { MyStudyModule } from '../../modules/mystudy/mystudy-module/module';

const MyStudyPage: NextPage = (): ReactElement => {
  return <MyStudyModule />;
};

export default MyStudyPage;
