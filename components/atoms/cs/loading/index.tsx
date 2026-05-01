import Image from 'next/image';
import { ReactElement } from "react";

export const Spinner = (): ReactElement => {
  return (
    <div className="flex items-center opacity-50 h-auto z-10 justify-center w-full" role="status">
      <Image
        src={"/loader.png"}
        width={40}
        height={40}
        alt={"loader"}
        className={"animate-spin mx-auto mt-[20%]"}
      />
    </div>
  );
};
