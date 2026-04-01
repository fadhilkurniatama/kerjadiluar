import { KomunitasModule } from '@/modules/admin/komunitas/module';
import { BaseLayout } from '@/modules/admin/base/BaseLayout';

export default function KomunitasPage() {
  return (
    <BaseLayout>
      <KomunitasModule />
    </BaseLayout>
  );
}
