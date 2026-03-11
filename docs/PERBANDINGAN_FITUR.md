# Perbandingan Ketiga Fitur

## Tabel Perbandingan Lengkap

| Aspek | Program Persiapan | Pelatihan | Pembiayaan |
|-------|------------------|-----------|------------|
| **Tujuan** | Pembelajaran umum | Pelatihan terjadwal | Bantuan biaya |
| **Jumlah Item** | 12 program | 8 pelatihan | 3 skema |
| **Filter** | Category + Level + Gratis | Category + Gratis | Tidak ada |
| **Search** | Ada | Ada | Tidak ada |
| **Detail Page** | Ada | Ada | Tidak ada |
| **Enrollment System** | Tidak ada | Ada (kuota) | Tidak ada |
| **Progress Bar** | Tidak ada | Ada | Tidak ada |
| **Badge** | Level + Gratis/Berbayar | Category + Hampir Penuh | Bunga/Sponsor |
| **Additional Info** | Duration + Participants | Instructor + Schedule | Requirements |
| **Extra Components** | - | - | FAQ + WhatsApp CTA |
| **Form Sections** | 2 sections | 2 sections | 3 sections |
| **Upload File** | Tidak ada | Tidak ada | Ada (KTP + docs) |

## Kesamaan Antar Fitur

### 1. Struktur Routing
Semua menggunakan pola yang sama:
```
/feature/
├── page.tsx                    # Main list
├── [id]/
│   ├── page.tsx               # Detail (kecuali pembiayaan)
│   └── daftar/
│       ├── page.tsx           # Registration
│       └── sukses/
│           └── page.tsx       # Success
```

### 2. Component Pattern
```
module.tsx (main logic)
    ↓
components/ (reusable parts)
    ↓
hooks/constant.ts (data)
```

### 3. Styling Theme
- Background: Cream (#f5f3ee)
- Primary: Red gradient
- Accent: Gold/amber
- Icons: Lucide React
- Hover: shadow-2xl + translate-y

### 4. Form Structure
Semua form memiliki:
- Data Diri section
- Preferensi/Additional section
- Validation
- Success page dengan auto redirect

### 5. Responsive Grid
```css
grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
```

## Perbedaan Kunci

### Program Persiapan
**Focus:** Pembelajaran jangka panjang
**Unique:** 
- Filter level (Pemula/Menengah/Lanjutan)
- 6 color patterns untuk cards
- Participant count

### Pelatihan
**Focus:** Training dengan jadwal spesifik
**Unique:**
- Enrollment system dengan kuota
- Progress bar dengan color coding
- Instructor information
- Schedule information
- "Hampir Penuh" badge
- Disabled button jika penuh

### Pembiayaan
**Focus:** Financial assistance
**Unique:**
- Vertical card layout (bukan grid)
- Range nominal display
- Requirements list
- FAQ Accordion
- WhatsApp CTA
- File upload (KTP + docs)
- 3 sections form (vs 2 sections)

## Flow Diagram

### Program Persiapan Flow
```
Landing → Filter/Search → Card Grid → Detail → Form → Success
```

### Pelatihan Flow
```
Landing → Filter/Search → Card Grid (with progress) → Detail (with capacity) → Form → Success
```

### Pembiayaan Flow
```
Landing → Card List → FAQ → WhatsApp CTA → Form (with upload) → Success
```

## Data Management

### Program Persiapan
```typescript
DUMMY_PROGRAMS: Program[] = [
    {
        id, name, category, level, duration,
        description, isFree, price, thumbnail, participants
    }
]
```

### Pelatihan
```typescript
DUMMY_PELATIHAN: Pelatihan[] = [
    {
        id, name, category, description, instructor,
        duration, schedule, enrolled, capacity,
        isFree, price, thumbnail
    }
]
```

### Pembiayaan
```typescript
DUMMY_PEMBIAYAAN: PembiayaanScheme[] = [
    {
        id, name, description, requirements,
        minAmount, maxAmount, badgeType, badgeLabel, icon
    }
]
```

## State Management Patterns

### Filtering State (Program & Pelatihan)
```typescript
const [selectedCategory, setSelectedCategory] = useState('...');
const [gratisOnly, setGratisOnly] = useState(false);
const [searchQuery, setSearchQuery] = useState('');
```

### Form State (Semua)
```typescript
const [formData, setFormData] = useState({
    nama: '',
    email: '',
    telepon: '',
    // ... more fields
});
```

### UI State (Semua)
```typescript
const [isLoading, setIsLoading] = useState(false);
```

### Unique State

**Pelatihan:**
```typescript
// Tidak ada state tambahan, logic di component
const percentage = (enrolled / capacity) * 100;
```

**Pembiayaan:**
```typescript
const [openIndex, setOpenIndex] = useState<number | null>(null); // FAQ
const [ktpFile, setKtpFile] = useState<File | null>(null); // Upload
```

## Best Practices yang Digunakan

### 1. Component Reusability
- EmptyState component digunakan di semua fitur
- Skeleton loading pattern konsisten
- Card hover effects sama

### 2. Type Safety
- Semua data memiliki TypeScript interface
- Props typing untuk semua components

### 3. Responsive Design
- Mobile-first approach
- Breakpoints konsisten (md, lg, xl)

### 4. User Experience
- Loading states
- Empty states
- Error handling
- Success feedback
- Auto redirect

### 5. Code Organization
- Separation of concerns
- Single responsibility
- DRY principle

## Tips Maintenance

### Menambah Item Baru
1. Tambahkan data di `constant.ts`
2. Pastikan sesuai dengan interface
3. Thumbnail harus unique

### Mengubah Filter
1. Update state di `module.tsx`
2. Update filter logic
3. Update UI filter buttons

### Menambah Field Form
1. Update formData state
2. Update validation
3. Update success page display

### Styling Consistency
- Gunakan Tailwind classes yang sudah ada
- Follow color theme (red, cream, gold)
- Maintain hover effects pattern
