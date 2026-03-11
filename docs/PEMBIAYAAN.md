# Dokumentasi Pembiayaan

## Overview
Fitur Pembiayaan menyediakan 3 skema pembiayaan (Cicilan, Beasiswa, Sponsor Perusahaan) dengan FAQ dan CTA konsultasi WhatsApp.

## Perbedaan dengan Fitur Lain

| Aspek | Program/Pelatihan | Pembiayaan |
|-------|------------------|------------|
| List Type | Grid cards | Vertical cards |
| Filter | Ada (category, level, gratis) | Tidak ada |
| Search | Ada | Tidak ada |
| Detail Page | Ada | Tidak ada (langsung ke form) |
| Additional | - | FAQ + CTA Konsultasi |

## Struktur File

### 1. Routing (app/)
```
app/pembiayaan/
├── page.tsx                           # Route utama /pembiayaan
└── [schemeId]/
    └── ajukan/
        ├── page.tsx                   # Route pengajuan
        └── sukses/
            └── page.tsx               # Route sukses
```

### 2. Business Logic (modules/)
```
modules/pembiayaan/
├── module.tsx                         # Main page logic
├── components/
│   ├── PembiayaanCard.tsx             # Card skema pembiayaan
│   ├── FAQAccordion.tsx               # FAQ accordion
│   └── CTAKonsultasi.tsx              # WhatsApp CTA
└── ajukan/
    ├── module.tsx                     # Form pengajuan
    └── sukses/
        └── module.tsx                 # Success page
```

### 3. Data Management (hooks/)
```
hooks/pembiayaan/
├── constant.ts                        # Data skema pembiayaan
├── hook.ts                            # Custom hooks
├── api.ts                             # API calls (future)
└── type.d.ts                          # TypeScript types
```

## Alur Kerja Detail

### A. Main Page (module.tsx)

**Component Structure:**
```
Hero Section (Stats)
    ↓
Skema Pembiayaan Cards (3 cards)
    ↓
FAQ Accordion
    ↓
CTA Konsultasi (WhatsApp)
```

**Hero Stats:**
- 3 Skema pembiayaan
- 0% Bunga (untuk beasiswa)
- 100% Beasiswa tersedia
- 500+ Peserta terbantu

### B. Pembiayaan Card Component

**Card Structure:**
```typescript
<div className="card">
    {/* Icon */}
    <div className="icon-container">
        <CreditCard /> {/* atau GraduationCap, Building */}
    </div>
    
    {/* Badge */}
    <span className="badge">
        {badgeLabel} {/* Bunga Rendah / Tanpa Bunga / Full Sponsor */}
    </span>
    
    {/* Content */}
    <h3>{name}</h3>
    <p>{description}</p>
    
    {/* Range Nominal */}
    <div className="range">
        <span>RANGE NOMINAL</span>
        <p>{minAmount} - {maxAmount}</p>
    </div>
    
    {/* Syarat & Ketentuan */}
    <div className="requirements">
        <h4>Syarat & Ketentuan</h4>
        <ul>
            {requirements.map(req => <li>{req}</li>)}
        </ul>
    </div>
    
    {/* CTA Button */}
    <button onClick={() => navigate(`/pembiayaan/${id}/ajukan`)}>
        Ajukan Sekarang
    </button>
</div>
```

**Badge Colors:**
```typescript
const badgeColors = {
    'tanpa-bunga': 'bg-green-500',
    'bunga-rendah': 'bg-blue-500',
    'full-sponsor': 'bg-purple-500'
};
```

**Hover Effect:**
```css
hover:shadow-2xl hover:-translate-y-2 hover:border-red-500
```

### C. FAQ Accordion Component

**State Management:**
```typescript
const [openIndex, setOpenIndex] = useState<number | null>(null);

const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
};
```

**FAQ Data:**
```typescript
const faqs = [
    {
        question: "Apa saja skema pembiayaan yang tersedia?",
        answer: "Kami menyediakan 3 skema: Cicilan, Beasiswa, dan Sponsor Perusahaan..."
    },
    // ... 5 more FAQs
];
```

**Accordion Logic:**
```typescript
<div className="faq-item">
    <button onClick={() => toggleFAQ(index)}>
        <span>{question}</span>
        <ChevronDown className={openIndex === index ? 'rotate-180' : ''} />
    </button>
    
    {openIndex === index && (
        <div className="answer">
            {answer}
        </div>
    )}
</div>
```

### D. CTA Konsultasi Component

**WhatsApp Integration:**
```typescript
const whatsappNumber = '6281744817180';
const message = encodeURIComponent(
    'Halo, saya ingin berkonsultasi tentang pembiayaan program di KerjaDiluar'
);
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
```

**Component Structure:**
```typescript
<div className="cta-container gradient-background">
    {/* Decorative Elements */}
    <div className="floating-circles">
        <div className="circle circle-1" />
        <div className="circle circle-2" />
        <div className="circle circle-3" />
    </div>
    
    {/* Content */}
    <div className="content">
        <MessageCircle className="icon" />
        <h2>Butuh Bantuan Soal Pembiayaan?</h2>
        <p>Tim kami siap membantu Anda memilih skema yang tepat</p>
        
        <a href={whatsappUrl} target="_blank">
            <button>
                Konsultasi Gratis
                <ArrowRight />
            </button>
        </a>
    </div>
</div>
```

### E. Application Flow (ajukan/)

**Form Sections:**

1. **Data Pribadi**
```typescript
- Nama Lengkap
- Email
- Nomor Telepon
- Tempat Lahir
- Tanggal Lahir
- Alamat Lengkap
```

2. **Data Pekerjaan & Keuangan**
```typescript
- Pendidikan Terakhir
- Pekerjaan Saat Ini
- Penghasilan Per Bulan
- Jumlah Pengajuan
- Tujuan Pembiayaan
```

3. **Upload Dokumen**
```typescript
- KTP (wajib)
- Dokumen Pendukung (opsional: slip gaji, surat keterangan, dll)
```

**File Upload Logic:**
```typescript
const [ktpFile, setKtpFile] = useState<File | null>(null);
const [supportDocs, setSupportDocs] = useState<File[]>([]);

const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
        setKtpFile(files[0]);
    }
};
```

**Validation:**
```typescript
const validateForm = () => {
    if (!formData.nama || !formData.email || !formData.telepon) {
        alert('Mohon lengkapi data pribadi');
        return false;
    }
    
    if (!ktpFile) {
        alert('Upload KTP wajib dilakukan');
        return false;
    }
    
    return true;
};
```

### F. Success Page

**Unique Features:**

1. **Detail Pengajuan**
```typescript
<div className="detail-card">
    <h3>Detail Pengajuan Anda</h3>
    <div className="info-row">
        <span>Skema</span>
        <span>{schemeName}</span>
    </div>
    <div className="info-row">
        <span>Jumlah</span>
        <span>{amount}</span>
    </div>
    <div className="info-row">
        <span>Status</span>
        <span className="badge-pending">Menunggu Verifikasi</span>
    </div>
</div>
```

2. **Langkah Selanjutnya**
```typescript
const steps = [
    {
        icon: <FileText />,
        title: 'Verifikasi Dokumen',
        desc: 'Tim kami akan memverifikasi dokumen dalam 1-2 hari kerja'
    },
    {
        icon: <Phone />,
        title: 'Konfirmasi',
        desc: 'Kami akan menghubungi Anda untuk konfirmasi'
    },
    {
        icon: <CheckCircle />,
        title: 'Persetujuan',
        desc: 'Pengajuan disetujui dan proses pembiayaan dimulai'
    }
];
```

3. **Auto Redirect**
```typescript
useEffect(() => {
    const timer = setTimeout(() => {
        router.push('/pembiayaan');
    }, 10000); // 10 detik
    
    return () => clearTimeout(timer);
}, [router]);
```

## Data Structure (constant.ts)

```typescript
interface PembiayaanScheme {
    id: string;
    name: string;
    description: string;
    requirements: string[];
    minAmount: string;
    maxAmount: string;
    badgeType: 'tanpa-bunga' | 'bunga-rendah' | 'full-sponsor';
    badgeLabel: string;
    icon: string;
}

const DUMMY_PEMBIAYAAN: PembiayaanScheme[] = [
    {
        id: 'cicilan',
        name: 'Cicilan',
        minAmount: 'Rp 1.000.000',
        maxAmount: 'Rp 50.000.000',
        badgeType: 'bunga-rendah',
        // ...
    },
    // ... 2 more schemes
];
```

## Styling Patterns

### Card Layout:
```
Icon (gradient circle)
    ↓
Badge (colored)
    ↓
Title + Description
    ↓
Range Nominal (highlighted box)
    ↓
Syarat & Ketentuan (list)
    ↓
CTA Button
```

### Gradient Backgrounds:
```css
.gradient-red {
    background: linear-gradient(135deg, #dc2626 0%, #ec4899 100%);
}

.gradient-green {
    background: linear-gradient(135deg, #059669 0%, #10b981 100%);
}
```

### Info Box:
```css
.info-box {
    background: linear-gradient(to right, #fef3c7, #fde68a);
    border-left: 4px solid #f59e0b;
    padding: 1rem;
    border-radius: 0.5rem;
}
```

## Icons (Lucide React)
- CreditCard (cicilan)
- GraduationCap (beasiswa)
- Building (sponsor)
- MessageCircle (konsultasi)
- ChevronDown (accordion)
- FileText, Phone, CheckCircle (steps)
- Mail, Phone (contact)
