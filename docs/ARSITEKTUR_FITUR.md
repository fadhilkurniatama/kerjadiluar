# Dokumentasi Arsitektur Fitur

## Struktur Umum Aplikasi

Aplikasi ini menggunakan Next.js 13+ dengan App Router dan mengikuti pola arsitektur modular.

### Struktur Folder Utama

```
apps/kg/
├── app/                    # Next.js App Router (routing)
├── modules/                # Business logic & UI components
├── hooks/                  # Custom hooks & data management
├── components/             # Shared components
└── recoil/                 # State management (Recoil)
```

## Pola Arsitektur yang Digunakan

### 1. Separation of Concerns
- **app/**: Hanya untuk routing dan metadata
- **modules/**: Berisi logic dan UI untuk setiap fitur
- **hooks/**: Data fetching, constants, dan business logic
- **components/**: Reusable UI components

### 2. Component Structure
Setiap fitur memiliki struktur yang konsisten:
```
feature/
├── module.tsx              # Main page component
├── components/             # Feature-specific components
├── detail/                 # Detail page (jika ada)
└── daftar/                 # Registration flow (jika ada)
    ├── module.tsx          # Registration form
    └── sukses/             # Success page
        └── module.tsx
```

### 3. Data Flow
```
constant.ts → hooks → module.tsx → components
```

## Konvensi Penamaan

- **Page**: `page.tsx` (di folder app/)
- **Module**: `module.tsx` (di folder modules/)
- **Component**: `PascalCase.tsx`
- **Hook**: `use*.ts` atau `hook.ts`
- **Constant**: `constant.ts`
- **Type**: `type.d.ts` atau `types.ts`
