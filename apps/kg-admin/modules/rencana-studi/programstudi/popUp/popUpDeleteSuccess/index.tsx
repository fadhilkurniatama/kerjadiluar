import React from 'react';
import Image from 'next/image';

export const ModalDeleteSuccess = ({title}: { title: string }) => {

  return (
    <div className="flex flex-col items-center justify-center pb-4 px-4 w-[500px]">
      <div className="w-full pb-3 flex flex-col justify-center items-center">
      <Image src={'/assets/popup-reject-1.svg'} alt='image-popup' width={60} height={60}/>
      <Image src={'/assets/popup-confirm.svg'} alt='image-popup' width={200} height={200}/>
      <p className='font-bold'>{title}</p>
      </div>      
    </div>
  );
};
