'use client';
import React from 'react';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { EventList } from './event/event-list/section';

const AcaraKampusModule: NextPage = (): ReactElement => {
  return (
    <>
      <div className="w-full px-6 md:px-8 lg:px-10">
        <EventList />
      </div>
    </>
  );
};

export default AcaraKampusModule;
