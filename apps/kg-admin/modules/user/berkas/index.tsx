import { useParams } from 'next/navigation';
import { FC, ReactElement } from 'react';

export const LihatBerkasModule: FC = (): ReactElement => {
  const params = useParams();
  console.log(params);

  return <>ini adalah detail</>;
};
