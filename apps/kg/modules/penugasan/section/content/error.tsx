import Image from 'next/image';
import { FC, ReactElement } from 'react';

export const ErrorAssignment: FC = (): ReactElement => {
  return (
    <section>
      <Image
        src="/images/penugasan/empty.svg"
        alt="empty"
        width={500}
        height={500}
      />
      <h1>Oops, Website sedang error. Tunggu sebentar yaa!!.</h1>
    </section>
  );
};
