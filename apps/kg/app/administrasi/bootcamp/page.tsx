import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import BootcampAdministrationModule from '@kampus-gratis/apps/kg/modules/administration/bootcamp/module';

export default function BootcampAdministrationPage() {
  return (
    <BaseLayout title="Administrasi">
      <BootcampAdministrationModule />
    </BaseLayout>
  );
}
