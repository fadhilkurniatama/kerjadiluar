import Image from 'next/image';
import OrangBingungIcon from '../../../../public/images/mystudy/mystudy-module/orang-bingung.svg';
const FinishModule = () => {
  return (
    <div className="w-full min-h-[calc(100vh-343px)] flex items-center justify-center">
      <div className="w-fit p-1 lg:p-4 bg-white dark:bg-gray-600 mb-10">
        <Image
          src={OrangBingungIcon}
          alt="simulasi-null"
          style={{
            width: 'auto',
            height: 'auto',
          }}
          className="mx-auto"
        />
        <h1 className="text-center">
          Kamu belum menyelesaikan Bootcamp atau Mata Kuliah apapun.
        </h1>
      </div>
    </div>
  );
};

export default FinishModule;
