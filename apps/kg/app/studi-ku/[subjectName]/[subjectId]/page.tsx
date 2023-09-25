import { ReactElement } from 'react';
import { SubjectDetailsModule } from '../../../../modules/mystudy/subject-details/module';
type Tparams = {
  params: {
    subjectName: string;
    subjectId: string;
  };
};
const MyStudyPage = ({ params }: Tparams): ReactElement => {
  const { subjectName, subjectId } = params;
  const dataParams = {subjectName, subjectId}
  return <SubjectDetailsModule dataParams={dataParams} />;
};

export default MyStudyPage;
