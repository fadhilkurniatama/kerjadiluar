import { BreadCrumb, Button } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../components';
import { KonversiBreadcrumb } from './constants';
import HeroBg from './image/hero.svg';
import HeroBg2 from './image/hero2.png';
import Image from 'next/image';

const KonversiModule = () => {
  return (
    <BaseLayout>
      <BreadCrumb items={KonversiBreadcrumb} bgColor="bg-grey-100" />
      <div className="bg-grey-100">
        <div className="w-full min-h-[80vh] max-w-[1440px] mx-auto">
          <div className="bg-red-300 mt-5 mx-5 px-2 py-4 md:py-8 lg:py-2 flex flex-col lg:flex-row lg:gap-14">
            <section className="w-full">
              <div className="flex flex-col items-center lg:items-start lg:gap-10">
                <Image src={HeroBg} alt={'hero-background'} />
                <p className=" px-5 pt-5 text-sm md:text-base lg:text-[28px] text-justify font-semibold">
                  Konversi SKS : Rekognisi Pembelajaran Lampau (Kuliah,
                  Pelatihan, Magang, Kerja){' '}
                  <span className="text-primary-500 text-xs">
                    *Syarat Konversi
                  </span>
                </p>
              </div>
              <div className="w-full text-center lg:text-start mt-5 lg:ms-5">
                <Button
                  type="button"
                  className="bg-primary-500 text-white py-2 px-10 rounded-lg text-sm"
                >
                  Ajukan Konversi
                </Button>
              </div>
            </section>
            <section className="w-full hidden lg:flex lg:justify-end">
              <Image src={HeroBg2} alt={'hero-background'} />
            </section>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export default KonversiModule;
