# Dokumentasi Program Persiapan

## Overview
Fitur Program Persiapan adalah halaman yang menampilkan daftar program persiapan kerja luar negeri dengan filter kategori, level, dan gratis.

## Struktur File

### 1. Routing (app/)
```
app/program-persiapan/
├── page.tsx                           # Route utama /program-persiapan
├── [id]/
│   ├── page.tsx                       # Route detail /program-persiapan/[id]
│   └── daftar/
│       ├── page.tsx                   # Route pendaftaran
│       └── sukses/
│           └── page.tsx               # Route sukses pendaftaran
```

**Penjelasan:**
- `page.tsx` adalah file khusus Next.js untuk mendefinisikan route
- `[id]` adalah dynamic route parameter
- Setiap page.tsx hanya memanggil module yang sesuai

### 2. Business Logic (modules/)
```
modules/program-persiapan/
├── module.tsx                         # Main page logic
├── components/
│   ├── ProgramCard.tsx                # Card untuk setiap program
│   ├── EmptyState.tsx                 # Tampilan ketika tidak ada data
│   └── ProgramCardSkeleton.tsx        # Loading skeleton
├── detail/
│   └── module.tsx                     # Detail page logic
└── daftar/
    ├── module.tsx                     # Form pendaftaran
    └── sukses/
        └── module.tsx                 # Success page
```

### 3. Data Management (hooks/)
```
hooks/program-persiapan/
├── constant.ts                        # Data dummy program
├── hook.ts                            # Custom hooks
├── api.ts                             # API calls (future)
└── type.d.ts                          # TypeScript types
```

## Alur Kerja Detail

### A. Main Page (module.tsx)


**1. State Management**
```typescript
const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');
const [selectedLevel, setSelectedLevel] = useState('Semua Level');
const [gratisOnly, setGratisOnly] = useState(false);
const [searchQuery, setSearchQuery] = useState('');
const [isLoading, setIsLoading] = useState(false);
```

**2. Filter Logic**
```typescript
const filteredPrograms = DUMMY_PROGRAMS.filter(program => {
    // Filter berdasarkan kategori
    const matchCategory = selectedCategory === 'Semua Kategori' 
        || program.category === selectedCategory;
    
    // Filter berdasarkan level
    const matchLevel = selectedLevel === 'Semua Level' 
        || program.level === selectedLevel;
    
    // Filter berdasarkan gratis
    const matchGratis = !gratisOnly || program.isFree;
    
    // Filter berdasarkan search
    const matchSearch = program.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchCategory && matchLevel && matchGratis && matchSearch;
});
```

**3. Component Structure**
```
Hero Section (Stats)
    ↓
Search Bar
    ↓
Filter Section (Category + Level + Toggle Gratis)
    ↓
Result Counter
    ↓
Program Grid (4 columns responsive)
    ↓
Empty State (jika tidak ada hasil)
```

### B. Program Card Component

**Props:**
- `program`: Data program (id, name, category, level, duration, etc.)

**Features:**
- Thumbnail dengan gradient overlay
- Badge (Gratis/Berbayar + Level)
- Category dengan icon
- Hover effect (shadow + translate)
- Click → navigate ke detail page

**Color Pattern:**
6 kombinasi gradient yang berulang berdasarkan index % 6

### C. Detail Page

**Data Flow:**
```
URL params (id) → Find program by id → Display detail
```

**Sections:**
1. Breadcrumb navigation
2. Hero dengan background image
3. 2-column layout:
   - Left: Program info + description
   - Right: Stats cards (durasi, level, biaya, peserta)
4. CTA buttons (Kembali + Daftar)

### D. Registration Flow

**Form Sections:**
1. Data Diri (nama, email, telepon, pendidikan, pengalaman)
2. Preferensi (jadwal, motivasi)
3. Konfirmasi

**Validation:**
- Required fields check
- Email format validation
- Phone number format

**Submit Flow:**
```
Form Submit → Validation → Navigate to success page
```

### E. Success Page

**Features:**
- Animated background (confetti + floating circles)
- Program detail summary
- Next steps information
- Contact info (clickable email/phone)
- Auto redirect after 10 seconds

## Data Structure (constant.ts)

```typescript
interface Program {
    id: string;
    name: string;
    category: 'Bahasa' | 'Teknis' | 'Soft Skill';
    level: 'Pemula' | 'Menengah' | 'Lanjutan';
    duration: string;
    description: string;
    isFree: boolean;
    price?: string;
    thumbnail: string;
    participants: number;
}
```

## Styling Patterns

### Colors:
- Background: `#f5f3ee` (cream)
- Primary: Red theme (`from-red-600 via-pink-600 to-red-500`)
- Text: Dark gray for body, white for hero
- Accent: Gold/amber for descriptions

### Responsive Grid:
```css
grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
```

### Hover Effects:
```css
hover:shadow-2xl hover:-translate-y-2 transition-all duration-300
```

## Icons
Menggunakan Lucide React:
- Globe, Languages, Settings, Lightbulb (categories)
- Clock, BookOpen (info)
- Search, Filter, RefreshCw (actions)
