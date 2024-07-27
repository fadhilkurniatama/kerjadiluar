import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import CollegeAdministrationModule from '@kampus-gratis/apps/kg/modules/administration/perkuliahan/module';

export default function CollegeAdministrationPage() {
  return (
    <BaseLayout title="Administrasi">
      <CollegeAdministrationModule />
    </BaseLayout>
  );
}
