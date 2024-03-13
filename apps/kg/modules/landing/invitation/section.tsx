import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

const InvitationSection: FC = () => {
  return (
    <section className="flex flex-col h-full w-full px-2 md:px-8 justify-center mb-16">
      <main
        className={`md:flex max-w-5xl mx-auto w-full justify-center items-center rounded-md md:rounded-lg bg-white mt-10 h-[350px]  relative overflow-hidden p-4`}
      >
        <div className=" px-4 pt-2 pb-2 lg:px-8 md:w-1/2 w-full">
          <h1 className="font-bold lg:font-bold text-3xl lg:text-4xl md:py-4 pb-4">
            Segera daftarkan dirimu!
          </h1>
          <div className="flex gap-2 text-center font-semibold w-full flex-col lg:flex-row">
            <Link href="/auth/register" className="w-full">
              <button className="w-full bg-blue-base rounded-md p-2 text-white border-2 border-blue-base hover:bg-blue-base/90 hover:border-blue-base/90 transition-all">
                Daftar Bootcamp
              </button>
            </Link>
            <Link href="/semua-fitur" className="w-full">
              <button className="w-full border-2 border-blue-base rounded-md p-2 text-blue-base hover:bg-blue-base hover:text-white transition-all">
                Daftar Kampus Gratis
              </button>
            </Link>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex justify-end">
          <Image
            src="/images/invitation-2.png"
            width={515}
            height={515}
            alt="Partner Logo"
            loading="eager"
            priority={true}
            className="h-[100%] z-10 md:absolute -right-28 md:top-28 object-contain md:scale-[1.5] invisible md:visible"
          />
        </div>
      </main>
    </section>
  );
};

export default InvitationSection;
