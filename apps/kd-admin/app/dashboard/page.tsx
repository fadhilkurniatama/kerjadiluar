'use client';

import DashboardModule from '../../modules/dashboard/module';
import BaseLayout from '../../modules/base/BaseLayout';
import React from 'react';

export default function DashboardPage() {
  return (
    <BaseLayout>
      <DashboardModule />
    </BaseLayout>
  );
}
