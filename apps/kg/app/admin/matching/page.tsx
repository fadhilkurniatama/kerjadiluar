import { MatchingModule } from '@/modules/admin/matching/module';
import { BaseLayout } from '@/modules/admin/base/BaseLayout';

export default function MatchingPage() {
  return (
    <BaseLayout>
      <MatchingModule />
    </BaseLayout>
  );
}
