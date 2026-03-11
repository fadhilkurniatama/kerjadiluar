# Dokumentasi Pelatihan

## Overview
Fitur Pelatihan menampilkan daftar pelatihan aktif dengan sistem enrollment (pendaftaran peserta) dan progress bar kapasitas.

## Perbedaan dengan Program Persiapan

| Aspek | Program Persiapan | Pelatihan |
|-------|------------------|-----------|
| Focus | Program pembelajaran umum | Pelatihan spesifik dengan jadwal |
| Enrollment | Tidak ada sistem kuota | Ada sistem kuota peserta |
| Progress Bar | Tidak ada | Ada (enrollment/capacity) |
| Badge | Level + Gratis/Berbayar | Category + Hampir Penuh |
| Schedule | Tidak ada | Ada jadwal spesifik |
| Instructor | Tidak ada | Ada instruktur |

## Struktur File

### 1. Routing (app/)
```
app/pelatihan/
├── page.tsx                           # Route utama /pelatihan
├── [id]/
│   ├── page.tsx                       # Route detail /pelatihan/[id]
│   └── daftar/
│       ├── page.tsx                   # Route pendaftaran
│       └── sukses/
│           └── page.tsx               # Route sukses
```

### 2. Business Logic (modules/)
```
modules/pelatihan/
├── module.tsx                         # Main page logic
├── components/
│   ├── PelatihanCard.tsx              # Card dengan progress bar
│   ├── EmptyState.tsx                 # Empty state
│   └── PelatihanCardSkeleton.tsx      # Loading skeleton
├── detail/
│   └── module.tsx                     # Detail dengan info kapasitas
└── daftar/
    ├── module.tsx                     # Form pendaftaran
    └── sukses/
        └── module.tsx                 # Success page
```

### 3. Data Management (hooks/)
```
hooks/pelatihan/
├── constant.ts                        # Data dummy pelatihan
├── hook.ts                            # Custom hooks
├── api.ts                             # API calls (future)
└── type.d.ts                          # TypeScript types
```

## Alur Kerja Detail

### A. Main Page (module.tsx)

**1. State Management**
```typescript
const [selectedCategory, setSelectedCategory] = useState('Semua');
const [gratisOnly, setGratisOnly] = useState(false);
const [searchQuery, setSearchQuery] = useState('');
const [isLoading, setIsLoading] = useState(false);
```

**2. Filter Logic**
```typescript
const filteredPelatihan = DUMMY_PELATIHAN.filter(pelatihan => {
    const matchCategory = selectedCategory === 'Semua' 
        || pelatihan.category === selectedCategory;
    const matchGratis = !gratisOnly || pelatihan.isFree;
    const matchSearch = pelatihan.name.toLowerCase()
        .includes(searchQuery.toLowerCase());
    
    return matchCategory && matchGratis && matchSearch;
});
```

**3. Hero Stats**
- 8 Pelatihan Aktif
- 1.8K+ Total Peserta
- 95% Tingkat Kelulusan
- 4.8 Rating

### B. Pelatihan Card Component

**Unique Features:**
1. **Progress Bar Enrollment**
```typescript
const percentage = (enrolled / capacity) * 100;
const progressColor = percentage < 70 ? 'bg-green-500' 
    : percentage < 90 ? 'bg-orange-500' 
    : 'bg-red-500';
```

2. **Badge "Hampir Penuh"**
```typescript
{percentage >= 90 && (
    <span className="bg-orange-500 text-white">
        Hampir Penuh
    </span>
)}
```

3. **Additional Info**
- Instructor dengan icon User
- Duration dengan icon Clock
- Schedule dengan icon Calendar
- Progress: "XX/XX peserta (XX%)"

### C. Detail Page

**Unique Sections:**

1. **Info Cards dengan Mini Progress Bar**
```typescript
<div className="bg-white rounded-lg p-6">
    <h3>Kapasitas</h3>
    <p>{enrolled}/{capacity} peserta</p>
    <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`h-2 rounded-full ${progressColor}`} 
             style={{ width: `${percentage}%` }} />
    </div>
</div>
```

2. **Instruktur Card**
```typescript
<div className="flex items-center gap-4">
    <div className="w-16 h-16 rounded-full bg-gradient-to-br 
                    from-red-500 to-pink-500 flex items-center 
                    justify-center">
        <User className="w-8 h-8 text-white" />
    </div>
    <div>
        <h3>{instructor}</h3>
        <span className="badge">Pengajar</span>
    </div>
</div>
```

3. **CTA Button Logic**
```typescript
const isFull = enrolled >= capacity;

<button 
    disabled={isFull}
    className={isFull ? 'opacity-50 cursor-not-allowed' : ''}
>
    {isFull ? 'Pelatihan Penuh' : 'Daftar Pelatihan'}
</button>
```

### D. Registration Flow

**Form Sections:**
1. Data Diri (nama, email, telepon, pendidikan, pengalaman kerja)
2. Preferensi (jadwal, motivasi)
3. Konfirmasi

**Sama dengan Program Persiapan, tapi context berbeda**

### E. Success Page

**Features:**
- Detail pelatihan yang didaftar
- Informasi jadwal dan instruktur
- Langkah selanjutnya
- Contact info
- Auto redirect

## Data Structure (constant.ts)

```typescript
interface Pelatihan {
    id: string;
    name: string;
    category: 'Bahasa' | 'Teknis' | 'Budaya';
    description: string;
    instructor: string;
    duration: string;
    schedule: string;
    enrolled: number;      // Jumlah peserta terdaftar
    capacity: number;      // Kapasitas maksimal
    isFree: boolean;
    price?: string;
    thumbnail: string;
}
```

## Progress Bar Logic

### Color Coding:
```typescript
const getProgressColor = (percentage: number) => {
    if (percentage < 70) return 'bg-green-500';      // Masih banyak slot
    if (percentage < 90) return 'bg-orange-500';     // Mulai penuh
    return 'bg-red-500';                             // Hampir/sudah penuh
};
```

### Badge Logic:
```typescript
const showHampirPenuhBadge = (enrolled / capacity) >= 0.9;
const showPenuhBadge = enrolled >= capacity;
```

## Styling Patterns

### Progress Bar:
```css
.progress-container {
    width: 100%;
    background: #e5e7eb;
    border-radius: 9999px;
    height: 0.5rem;
}

.progress-bar {
    height: 0.5rem;
    border-radius: 9999px;
    transition: width 0.3s ease;
}
```

### Card Layout:
```
Thumbnail (aspect-video)
    ↓
Badges (Category + Hampir Penuh)
    ↓
Title + Description
    ↓
Instructor + Duration + Schedule
    ↓
Divider
    ↓
Progress Bar + Text
```

## Icons (Lucide React)
- User (instructor)
- Clock (duration)
- Calendar (schedule)
- BookOpen (general info)
- CheckCircle (success)
- Mail, Phone (contact)
