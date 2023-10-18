'use client';

import { AdministrationModule } from '../../modules/administration/module';
import { NextPage } from 'next';
import { ReactElement } from 'react';

const AdministrationPage: NextPage = (): ReactElement => {
  return <AdministrationModule />;
};

export default AdministrationPage;
