'use client';

import Image from 'next/image';
import { FC, useState } from 'react';
import type { AboutSectionProps, TabKey } from './landing-about';
import { AboutTabs } from './constant';
import TabCard from './common/tab-card';
import ContentCard from './common/content-card';

const AboutSection: FC<AboutSectionProps> = ({
  initialTab = 'tentang',
  className,
}) => {
  const [active, setActive] = useState<TabKey>(initialTab);

  return (
    <section
      className={[
        'relative px-4 sm:px-6 md:px-10 lg:px-16 py-12',
        className,
      ].join(' ')}
    >
      <div
        className="
          pointer-events-none absolute inset-x-0 bottom-0
          top-64 sm:top-72 lg:top-80
          bg-white rounded-t-3xl
        "
        aria-hidden
      />
      <div className="relative mb-12 flex flex-col items-center">
        <h1 className="text-3xl sm:text-4xl font-bold leading-none text-center uppercase">
          Profil Kami
        </h1>
        <div className="relative w-[180px] sm:w-[220px] h-[18px] sm:h-[22px] mt-2">
          <Image
            src="/images/kerjadiluar/landingPage/about/profile-title-wave.svg"
            alt="profile-title-wave"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
      <div
        className="relative mx-auto max-w-screen-xl grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        role="tablist"
        aria-label="Profil Kami"
      >
        {AboutTabs.map((item) => (
          <TabCard
            key={item.key}
            item={item}
            isActive={item.key === active}
            onClick={() => setActive(item.key)}
          />
        ))}
      </div>
      <div className="relative mx-auto max-w-5xl mt-8 sm:mt-10">
        <ContentCard active={active} />
      </div>
    </section>
  );
};

export default AboutSection;
