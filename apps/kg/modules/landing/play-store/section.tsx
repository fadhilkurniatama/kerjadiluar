import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

const PlayStoreSection: FC = () => {
  return (
    <section className="flex flex-col pb-4 md:pb-12 w-full px-8 justify-center">
      <div className="max-w-[1200px] mx-auto rounded-lg overflow-hidden">
        <Link
          target="_blank"
          href="https://play.google.com/store/apps/details?id=id.kampusgratis.app"
        >
          <Image
            src="/images/play-store-banner.png"
            width={1400}
            height={1400}
            alt="play-store-banner"
            className="transform transition-all duration-300 hover:brightness-110"
          />
        </Link>
      </div>
    </section>
  );
};

export default PlayStoreSection;
