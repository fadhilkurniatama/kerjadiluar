import { AssignmentModule } from '../../modules/assignment/module';
import { NextPage } from 'next';
import { ReactElement } from 'react';

const AssignmentPages: NextPage = (): ReactElement => {
  return <AssignmentModule />;
};

export default AssignmentPages;
