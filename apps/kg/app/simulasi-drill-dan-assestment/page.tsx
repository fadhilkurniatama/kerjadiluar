import { DrillSimulasiModule } from '../../modules/drill-simulasi/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Simulasi Drill dan Assestment',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const DrilSimulationAndAssestment: NextPage = (): ReactElement => {
  return <DrillSimulasiModule />;
};

export default DrilSimulationAndAssestment;
