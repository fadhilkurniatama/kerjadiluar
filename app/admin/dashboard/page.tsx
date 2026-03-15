'use client';

import DashboardModule from '@/modules/admin/dashboard/module';
import BaseLayout from '@/modules/admin/base/BaseLayout';
import React from 'react';

export default function DashboardPage() {
  return (
    <BaseLayout>
      <DashboardModule />
    </BaseLayout>
  );
}
