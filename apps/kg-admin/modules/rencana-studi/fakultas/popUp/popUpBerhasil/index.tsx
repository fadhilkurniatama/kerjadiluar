import React from 'react';

import Image from 'next/image';


export const ModalPopUpBerhasil = ({title}: { title: string }) => {

  return (
    <div className="flex flex-col items-center justify-center pb-4 px-4 w-[500px]">
      <div className="w-full pb-3 flex flex-col gap-y-4 justify-center items-center">
      <Image src={'/assets/image-popup-berhasil.png'} alt='image-popup' width={200} height={200}/>
      <p className='font-bold'>{title}</p>
      </div>      
    </div>
  );
};
