import { FC } from 'react';
import Image from 'next/image';

const WorkflowSection: FC = () => {
  return (
    <section className="flex flex-col pb-4 md:pb-12 w-full px-8 justify-center ">
      <div className="text-center mb-12 space-y-4">
        <div className="relative mb-14">
          <h1 className="mt-16 text-3xl text-black font-bold leading-none text-center">
            ALUR PROSES KERJADILUAR.ID
          </h1>
          <Image
            width={100}
            height={100}
            src="/images/kerjadiluar/landingPage/workflow/workflow-title-wave.svg"
            alt="workflow-title-wave"
            className="absolute z-5 w-full h-full object-fit"
            priority={true}
          />
        </div>
        <p className="text-[18px] md:text-[22px] leading-relaxed font-semibold text-[#D0104C] max-w-[1200px] mx-auto">
          Bekerja ke luar negeri kini nggak perlu bingung. Kami siapkan alur
          lengkap dan terarah, dari awal daftar sampai kamu sukses bekerja dan
          pulang ke Indonesia dengan aman dan terjamin.
        </p>
      </div>
      <div className="max-w-[1200px] mx-auto rounded-lg overflow-hidden">
        <div className="relative w-full">
          <Image
            src="/images/kerjadiluar/landingPage/workflow/workflow-flowchart-kerjadiluar.png"
            width={1400}
            height={1400}
            alt="workflow-flowchart-kerjadiluar"
            className=" w-full h-auto transform transition-all duration-300 hover:brightness-110"
          />
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
