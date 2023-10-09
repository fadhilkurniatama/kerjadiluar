import { FakultasSection } from '../../../modules/rencana-studi/fakultas/index';
import BaseLayout from '../../../modules/base/BaseLayout';
import React from 'react';
import Button from '../../../components/button/Button';
import Searchbar from '../../../components/searchbar/Searchbar';

const FakultasPage = () => {
  return (
    <BaseLayout>
      <div className="flex justify-between w-full bg-neutral-100 mb-5 ">
        <h1 className="text-2xl font-bold">Fakultas</h1>
        <div className="flex gap-x-2">
          <Button
            plus={true}
            title="Fakultas"
            buttonStyle="px-6 bg-blue-base text-white rounded-md"
          />
          <Searchbar placeholder="search" />
        </div>
      </div>
      <FakultasSection />
    </BaseLayout>
  );
};

export default FakultasPage;
