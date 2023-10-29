'use client';
import { ReactElement } from 'react';
import DrillSimulasion from './page';
import { DetailModule } from '../../../modules/drill-simulasi/section/detail/module';

type Tparams = {
  params: {
    id: string
  }
}

const Detail = ({ params }: Tparams): ReactElement => {
  const {id} = params;
  return <DetailModule/>;
};

export default Detail;
