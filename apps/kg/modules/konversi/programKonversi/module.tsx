import { BreadCrumb, Button } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../../components';
import { KonversiBreadcrumb } from '../constants';
import Image from 'next/image';
import HeroBg2 from '../image/hero2.png';
import KonversiKerjaImg from '../image/konversi-kerja.svg';
import KonversiMagangImg from '../image/konversi-magang.svg';
import KonversiPelatihanImg from '../image/konversi-pelatihan.svg';
import KonversiSksImg from '../image/konversi-sks.svg';
import { Card } from '@kampus-gratis/components/molecules';

const ProgramKonversiModule = () => {
  return (
    <BaseLayout>
      <BreadCrumb items={KonversiBreadcrumb} bgColor="bg-grey-100" />
      <div className="px-8 md:px-14 lg:px-16 py-4 md:py-6 lg:py-14 flex flex-col gap-16">
        <div className="w-full flex justify-end">
          <Button
            type="button"
            className="bg-transparent text-primary-500 border-2 border-primary-500 py-2 px-10 rounded-lg text-sm"
          >
            Riwayat Pengajuan Konversi
          </Button>
        </div>
        <div className="w-full h-full flex justify-between">
          <div className="w-full flex rounded-l-md lg:rounded-l-lg bg-blue-base text-white">
            <div className="pl-4 lg:pl-8 flex flex-col gap-3 justify-center">
              <h1 className="font-bold lg:font-semibold text-lg md:text-3xl lg:text-4xl">
                Konversi SKS
              </h1>
              <h4 className="text-xs font-normal md:text-lg lg:text-xl">
                Pilih Program yang ingin kamu konversi
              </h4>
            </div>
          </div>
          <div className="flex justify-end">
            <Image
              src={HeroBg2}
              alt={'hero-background'}
              width={431}
              height={431}
              className="h-[108px] md:h-[178px] lg:h-[248px] object-cover overflow-hidden rounded-r-md lg:rounded-r-lg"
            />
          </div>
        </div>
        <div className="flex lg:flex-row flex-col justify-between gap-16">
          <Card
            imgStyle="w-[25%] mx-auto"
            hasImage
            imgwidth={20}
            imgheight={20}
            src={KonversiSksImg}
            title="Konversi SKS Perkuliahan"
            className="lg:rounded-lg rounded-md text-center"
            titleStyle="font-bold text-md my-3 "
          >
            <p className="text-xs font-thin">
              Isi administrasi kamu sekarang untuk dapat mengikuti program
              Kampus Gratis
            </p>
          </Card>
          <Card
            imgStyle="w-[25%] mx-auto"
            hasImage
            imgwidth={20}
            imgheight={20}
            src={KonversiPelatihanImg}
            title="Konversi Pelatihan"
            className="lg:rounded-lg rounded-md text-center"
            titleStyle="font-bold text-md my-3 "
          >
            <p className="text-xs font-thin">
              Isi administrasi kamu sekarang untuk dapat mengikuti program
              Kampus Gratis
            </p>
          </Card>
          <Card
            imgStyle="w-[25%] mx-auto"
            hasImage
            imgwidth={20}
            imgheight={20}
            src={KonversiMagangImg}
            title="Konversi Magang"
            className="lg:rounded-lg rounded-md text-center"
            titleStyle="font-bold text-md my-3 "
          >
            <p className="text-xs font-thin">
              Isi administrasi kamu sekarang untuk dapat mengikuti program
              Kampus Gratis
            </p>
          </Card>
          <Card
            imgStyle="w-[25%] mx-auto"
            hasImage
            imgwidth={20}
            imgheight={20}
            src={KonversiKerjaImg}
            title="Konversi Kerja"
            className="lg:rounded-lg rounded-md text-center"
            titleStyle="font-bold text-md my-3 "
          >
            <p className="text-xs font-thin">
              Isi administrasi kamu sekarang untuk dapat mengikuti program
              Kampus Gratis
            </p>
          </Card>
        </div>
      </div>
    </BaseLayout>
  );
};

export default ProgramKonversiModule;
