# Admin Redesign & Feature Shelling Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the admin sidebar, header, and layout for better aesthetics and responsiveness, while preparing "shell" pages for all missing features.

**Architecture:** Refactor `BaseLayout` to be more robust and responsive, move it to the root admin layout for consistency, and generate boilerplate code for all admin modules.

**Tech Stack:** Next.js (App Router), Tailwind CSS, Lucide React, Next-Auth.

---

### Task 1: Create Shared Admin UI Components

**Files:**
- Create: `components/admin/shared/PageHeader.tsx`
- Create: `components/admin/shared/EmptyState.tsx`

- [ ] **Step 1: Create PageHeader component**
```tsx
'use client';
import React from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface PageHeaderProps {
  title: string;
  breadcrumbs: { label: string; href?: string }[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, breadcrumbs }) => {
  return (
    <div className="mb-8">
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
        {breadcrumbs.map((bc, i) => (
          <React.Fragment key={i}>
            {bc.href ? (
              <Link href={bc.href} className="hover:text-blue-600 transition-colors">
                {bc.label}
              </Link>
            ) : (
              <span>{bc.label}</span>
            )}
            {i < breadcrumbs.length - 1 && <ChevronRight size={12} />}
          </React.Fragment>
        ))}
      </nav>
      <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
    </div>
  );
};
```

- [ ] **Step 2: Create EmptyState component**
```tsx
'use client';
import React from 'react';
import { LucideIcon, Info } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon: LucideIcon;
  suggestedComponents: string[];
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, description, icon: Icon, suggestedComponents }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center text-center max-w-2xl mx-auto shadow-sm">
      <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
        <Icon size={32} />
      </div>
      <h2 className="text-xl font-bold text-slate-800 mb-2">{title}</h2>
      <p className="text-slate-500 mb-8">{description}</p>
      
      <div className="w-full bg-slate-50 rounded-lg p-6 border border-slate-100 text-left">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider mb-4">
          <Info size={14} />
          <span>Informasi Developer (Magang)</span>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Silakan gunakan komponen berikut dari <code>@/components/admin</code> atau <code>@/components/atoms</code> untuk membangun halaman ini:
        </p>
        <div className="flex flex-wrap gap-2">
          {suggestedComponents.map((comp) => (
            <span key={comp} className="px-2 py-1 bg-white border border-slate-200 rounded text-xs font-mono text-slate-700">
              {comp}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
```

- [ ] **Step 3: Commit UI components**
```bash
git add components/admin/shared/
git commit -m "feat(admin): add shared PageHeader and EmptyState components"
```

---

### Task 2: Redesign Sidebar & Navbar Visuals

**Files:**
- Modify: `components/admin/sidebar/Sidebar.tsx`
- Modify: `components/admin/navbar/Navbar.tsx`

- [ ] **Step 1: Update Sidebar colors and responsive behavior**
- Update colors to Kerjadiluar Blue (#1E3A8A).
- Add collapsible state.
- Ensure drawer behavior for mobile.

- [ ] **Step 2: Update Navbar with Breadcrumb and cleaner profile**
- Add breadcrumb integration.
- Clean up notification and profile dropdown.

- [ ] **Step 3: Commit design changes**
```bash
git add components/admin/sidebar/Sidebar.tsx components/admin/navbar/Navbar.tsx
git commit -m "style(admin): redesign sidebar and navbar for better aesthetics and responsiveness"
```

---

### Task 3: Refactor Layout Architecture

**Files:**
- Modify: `app/admin/layout.tsx`
- Modify: `modules/admin/base/BaseLayout.tsx`
- Modify: `app/admin/dashboard/page.tsx`
- Modify: `app/admin/peserta/page.tsx`

- [ ] **Step 1: Move BaseLayout to root admin layout**
Modify `app/admin/layout.tsx` to include `BaseLayout`.

- [ ] **Step 2: Update individual pages to remove redundant BaseLayout wrapping**
Modify existing pages in `app/admin/` to just return the module content.

- [ ] **Step 3: Commit layout refactoring**
```bash
git add app/admin/layout.tsx modules/admin/base/BaseLayout.tsx app/admin/dashboard/page.tsx app/admin/peserta/page.tsx
git commit -m "refactor(admin): centralize BaseLayout in root admin layout"
```

---

### Task 4: Generate Feature Shells (Automation)

**Files:**
- Create: `app/admin/[feature]/page.tsx` (for 20+ features)
- Create: `modules/admin/[feature]/module.tsx` (for 20+ features)

- [ ] **Step 1: Create a shell script to generate missing folders and files**
Use the list of features from `BaseLayout.tsx`.

- [ ] **Step 2: Run the script to generate all shells**
Verify that all pages are accessible from the sidebar.

- [ ] **Step 3: Commit all generated shells**
```bash
git add app/admin/ modules/admin/
git commit -m "feat(admin): generate feature shells for interns"
```

---

### Task 5: Final Validation & Testing

- [ ] **Step 1: Verify responsiveness on all screen sizes**
- [ ] **Step 2: Ensure navigation works for all 20+ shell pages**
- [ ] **Step 3: Check auth middleware still protects all admin routes**
