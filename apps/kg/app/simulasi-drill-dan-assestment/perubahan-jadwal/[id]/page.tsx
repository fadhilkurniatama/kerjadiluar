'use client';

import { RescheduleModule } from '../../../../modules/drill-simulasi/section/reschedule/module';
import { ReactElement } from 'react';

type Tparams = {
  params: {
    id: string;
  };
};

const RescheduleSimulation = ({ params }: Tparams): ReactElement => {
  const { id } = params;
  // console.log(id)
  return <RescheduleModule />;
};

export default RescheduleSimulation;
