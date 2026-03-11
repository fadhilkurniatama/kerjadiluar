# Dokumentasi Fitur KerjaDiluar

Dokumentasi lengkap untuk memahami struktur dan implementasi fitur Program Persiapan, Pelatihan, dan Pembiayaan.

## 📚 Daftar Dokumentasi

### 1. [Arsitektur Fitur](./ARSITEKTUR_FITUR.md)
Penjelasan tentang struktur folder, pola arsitektur, dan konvensi penamaan yang digunakan dalam project.

**Topik:**
- Struktur folder aplikasi
- Separation of concerns
- Component structure
- Data flow
- Konvensi penamaan

### 2. [Program Persiapan](./PROGRAM_PERSIAPAN.md)
Dokumentasi lengkap fitur Program Persiapan dari routing hingga styling.

**Topik:**
- Struktur file dan routing
- Filter logic (kategori, level, gratis)
- Program card component
- Detail page
- Registration flow
- Success page
- Data structure

### 3. [Pelatihan](./PELATIHAN.md)
Dokumentasi lengkap fitur Pelatihan dengan sistem enrollment dan progress bar.

**Topik:**
- Perbedaan dengan Program Persiapan
- Enrollment system
- Progress bar logic
- Color coding
- Badge "Hampir Penuh"
- Instructor information
- Capacity management

### 4. [Pembiayaan](./PEMBIAYAAN.md)
Dokumentasi lengkap fitur Pembiayaan dengan FAQ dan WhatsApp integration.

**Topik:**
- 3 skema pembiayaan
- Card layout vertical
- FAQ Accordion
- WhatsApp CTA
- File upload (KTP + docs)
- Form 3 sections
- Range nominal display

### 5. [Perbandingan Fitur](./PERBANDINGAN_FITUR.md)
Tabel perbandingan lengkap antara ketiga fitur dengan kesamaan dan perbedaan.

**Topik:**
- Tabel perbandingan
- Kesamaan antar fitur
- Perbedaan kunci
- Flow diagram
- Data management
- State management patterns
- Best practices

### 6. [Contoh Kode](./CONTOH_KODE.md)
Contoh kode praktis untuk berbagai komponen dan pattern yang digunakan.

**Topik:**
- Filter component
- Card component
- Form dengan validation
- Accordion (FAQ)
- Loading skeleton
- Empty state
- File upload
- WhatsApp integration
- Auto redirect
- Responsive grid

## 🚀 Quick Start

### Untuk Memahami Struktur
1. Baca [Arsitektur Fitur](./ARSITEKTUR_FITUR.md) terlebih dahulu
2. Pilih fitur yang ingin dipelajari
3. Lihat [Contoh Kode](./CONTOH_KODE.md) untuk implementasi praktis

### Untuk Membandingkan Fitur
Langsung ke [Perbandingan Fitur](./PERBANDINGAN_FITUR.md)

### Untuk Implementasi
1. Pahami struktur dari dokumentasi fitur
2. Copy contoh kode dari [Contoh Kode](./CONTOH_KODE.md)
3. Sesuaikan dengan kebutuhan

## 📁 Struktur Project

```
fe-kerjadiluar/
├── apps/kg/
│   ├── app/                          # Next.js routing
│   │   ├── program-persiapan/
│   │   ├── pelatihan/
│   │   └── pembiayaan/
│   ├── modules/                      # Business logic
│   │   ├── program-persiapan/
│   │   ├── pelatihan/
│   │   └── pembiayaan/
│   ├── hooks/                        # Data management
│   │   ├── program-persiapan/
│   │   ├── pelatihan/
│   │   └── pembiayaan/
│   └── components/                   # Shared components
└── docs/                             # Dokumentasi (folder ini)
```

## 🎯 Konsep Kunci

### 1. Modular Architecture
Setiap fitur adalah modul independen dengan struktur yang konsisten.

### 2. Component Reusability
Komponen seperti EmptyState, Skeleton, dan Card pattern dapat digunakan ulang.

### 3. Type Safety
Semua data memiliki TypeScript interface untuk type safety.

### 4. Responsive Design
Mobile-first approach dengan breakpoints konsisten.

### 5. User Experience
- Loading states
- Empty states
- Error handling
- Success feedback
- Auto redirect

## 🎨 Design System

### Colors
- **Background**: `#f5f3ee` (cream)
- **Primary**: Red gradient (`from-red-600 via-pink-600 to-red-500`)
- **Accent**: Gold/amber (`text-amber-500`)
- **Text**: Dark gray untuk body, white untuk hero

### Typography
- **Titles**: Uppercase, bold
- **Descriptions**: Gold/amber color
- **Body**: Regular weight, gray color

### Spacing
- **Container**: `max-w-[1440px] mx-auto`
- **Padding**: `px-6 md:px-14 lg:px-16`
- **Gap**: `gap-6` untuk grid

### Effects
- **Hover**: `hover:shadow-2xl hover:-translate-y-2`
- **Transition**: `transition-all duration-300`
- **Focus**: `focus:ring-2 focus:ring-red-200`

## 🔧 Tech Stack

- **Framework**: Next.js 13+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State**: React Hooks + Recoil (untuk global state)
- **Routing**: Next.js App Router

## 📝 Konvensi Kode

### File Naming
- **Pages**: `page.tsx`
- **Modules**: `module.tsx`
- **Components**: `PascalCase.tsx`
- **Hooks**: `hook.ts` atau `use*.ts`
- **Constants**: `constant.ts`
- **Types**: `type.d.ts`

### Component Structure
```typescript
// 1. Imports
import { FC } from 'react';

// 2. Types/Interfaces
interface Props {
    // ...
}

// 3. Component
export const Component: FC<Props> = ({ props }) => {
    // 4. State
    const [state, setState] = useState();
    
    // 5. Effects
    useEffect(() => {}, []);
    
    // 6. Handlers
    const handleClick = () => {};
    
    // 7. Render
    return <div>...</div>;
};
```

### State Naming
- Boolean: `isLoading`, `hasError`, `canSubmit`
- Arrays: `items`, `programs`, `pelatihan`
- Objects: `formData`, `userData`, `config`
- Functions: `handleClick`, `onSubmit`, `fetchData`

## 🐛 Debugging Tips

### 1. Check Console
```typescript
console.log('State:', state);
console.log('Filtered:', filteredData);
```

### 2. React DevTools
Gunakan React DevTools untuk inspect component state dan props.

### 3. Network Tab
Check API calls di Network tab browser.

### 4. TypeScript Errors
Pastikan semua types sudah benar dan tidak ada `any`.

## 📞 Contact

Jika ada pertanyaan atau butuh bantuan:
- Email: kontak@kerjadiluar.com
- Phone: +62 817-4481-7180
- WhatsApp: [Chat](https://wa.me/6281744817180)

## 📄 License

Dokumentasi ini adalah bagian dari project KerjaDiluar.

---

**Last Updated**: 2026-03-11
**Version**: 1.0.0
