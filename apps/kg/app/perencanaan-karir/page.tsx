import React from 'react';
import { Maintenance } from '../../components/maintenance';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Perencanaan Karir',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const PerencanaanKarir: NextPage = () => {
  return (
    <>
      <Maintenance />
    </>
  );
};

export default PerencanaanKarir;
