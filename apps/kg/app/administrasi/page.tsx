'use client';

import { AdministrationModule } from 'apps/kg/modules';
import { NextPage } from 'next';
import { ReactElement } from 'react';

const AdministrationPage: NextPage = (): ReactElement => {
  return <AdministrationModule />;
};

export default AdministrationPage;
