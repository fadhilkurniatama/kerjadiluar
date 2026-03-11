# Contoh Kode Praktis

## 1. Membuat Filter Component

### Basic Filter (Category)
```typescript
// Component
const CategoryFilter = ({ selected, onSelect, categories }) => {
    return (
        <div className="flex gap-2">
            {categories.map(category => (
                <button
                    key={category}
                    onClick={() => onSelect(category)}
                    className={`px-4 py-2 rounded-lg transition-all ${
                        selected === category
                            ? 'bg-red-500 text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

// Usage di module.tsx
const [selectedCategory, setSelectedCategory] = useState('Semua');

<CategoryFilter
    selected={selectedCategory}
    onSelect={setSelectedCategory}
    categories={['Semua', 'Bahasa', 'Teknis', 'Soft Skill']}
/>
```

### Toggle Filter (Gratis Only)
```typescript
const GratisToggle = ({ checked, onChange }) => {
    return (
        <label className="flex items-center gap-2 cursor-pointer">
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="w-4 h-4"
            />
            <span>Gratis Saja</span>
        </label>
    );
};

// Usage
const [gratisOnly, setGratisOnly] = useState(false);

<GratisToggle checked={gratisOnly} onChange={setGratisOnly} />
```

## 2. Membuat Card Component

### Basic Card Structure
```typescript
interface CardProps {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    badge: string;
    onClick: () => void;
}

const Card: FC<CardProps> = ({ 
    id, title, description, thumbnail, badge, onClick 
}) => {
    return (
        <div
            onClick={onClick}
            className="bg-white rounded-xl overflow-hidden shadow-md 
                       hover:shadow-2xl hover:-translate-y-2 
                       transition-all duration-300 cursor-pointer"
        >
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden">
                <img
                    src={thumbnail}
                    alt={title}
                    className="w-full h-full object-cover 
                               hover:scale-110 transition-transform duration-300"
                />
                
                {/* Badge Overlay */}
                <div className="absolute top-4 right-4">
                    <span className="bg-red-500 text-white px-3 py-1 
                                   rounded-full text-sm font-semibold">
                        {badge}
                    </span>
                </div>
            </div>
            
            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {title}
                </h3>
                <p className="text-gray-600 line-clamp-2">
                    {description}
                </p>
            </div>
        </div>
    );
};
```

### Card dengan Progress Bar (Pelatihan)
```typescript
const PelatihanCard = ({ pelatihan }) => {
    const percentage = (pelatihan.enrolled / pelatihan.capacity) * 100;
    const progressColor = percentage < 70 ? 'bg-green-500'
        : percentage < 90 ? 'bg-orange-500'
        : 'bg-red-500';
    
    return (
        <div className="card">
            {/* ... thumbnail & content ... */}
            
            {/* Progress Section */}
            <div className="px-6 pb-6">
                <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">
                        {pelatihan.enrolled}/{pelatihan.capacity} peserta
                    </span>
                    <span className="font-semibold">
                        {percentage.toFixed(0)}%
                    </span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                        className={`h-2 rounded-full ${progressColor} 
                                   transition-all duration-300`}
                        style={{ width: `${percentage}%` }}
                    />
                </div>
            </div>
        </div>
    );
};
```

## 3. Membuat Form dengan Validation

### Form State & Validation
```typescript
const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        telepon: '',
        pendidikan: '',
        motivasi: ''
    });
    
    const [errors, setErrors] = useState({});
    
    // Handle input change
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error saat user mulai mengetik
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };
    
    // Validation
    const validate = () => {
        const newErrors: any = {};
        
        if (!formData.nama.trim()) {
            newErrors.nama = 'Nama wajib diisi';
        }
        
        if (!formData.email.trim()) {
            newErrors.email = 'Email wajib diisi';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Format email tidak valid';
        }
        
        if (!formData.telepon.trim()) {
            newErrors.telepon = 'Nomor telepon wajib diisi';
        } else if (!/^[0-9]{10,13}$/.test(formData.telepon)) {
            newErrors.telepon = 'Nomor telepon tidak valid';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    // Submit handler
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        
        if (validate()) {
            // Process form
            console.log('Form valid:', formData);
            router.push('/success');
        }
    };
    
    return (
        <form onSubmit={handleSubmit}>
            {/* Input Field */}
            <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">
                    Nama Lengkap *
                </label>
                <input
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border 
                               ${errors.nama ? 'border-red-500' : 'border-gray-300'}
                               focus:outline-none focus:ring-2 focus:ring-red-200`}
                    placeholder="Masukkan nama lengkap"
                />
                {errors.nama && (
                    <p className="text-red-500 text-sm mt-1">{errors.nama}</p>
                )}
            </div>
            
            {/* Submit Button */}
            <button
                type="submit"
                className="w-full bg-red-500 text-white py-3 rounded-lg
                           hover:bg-red-600 transition-colors"
            >
                Daftar Sekarang
            </button>
        </form>
    );
};
```

## 4. Membuat Accordion (FAQ)

```typescript
const FAQAccordion = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    
    const faqs = [
        {
            question: "Pertanyaan 1?",
            answer: "Jawaban 1..."
        },
        // ... more FAQs
    ];
    
    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    
    return (
        <div className="space-y-4">
            {faqs.map((faq, index) => (
                <div
                    key={index}
                    className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                    {/* Question Button */}
                    <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full px-6 py-4 flex justify-between 
                                   items-center hover:bg-gray-50 transition-colors"
                    >
                        <span className="font-semibold text-left">
                            {faq.question}
                        </span>
                        <ChevronDown
                            className={`w-5 h-5 transition-transform duration-300
                                       ${openIndex === index ? 'rotate-180' : ''}`}
                        />
                    </button>
                    
                    {/* Answer */}
                    {openIndex === index && (
                        <div className="px-6 pb-4 text-gray-600">
                            {faq.answer}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};
```

## 5. Membuat Loading Skeleton

```typescript
const CardSkeleton = () => {
    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-md">
            {/* Thumbnail Skeleton */}
            <div className="aspect-video bg-gray-200 animate-pulse" />
            
            {/* Content Skeleton */}
            <div className="p-6 space-y-3">
                {/* Title */}
                <div className="h-6 bg-gray-200 rounded animate-pulse w-3/4" />
                
                {/* Description */}
                <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
                </div>
                
                {/* Button */}
                <div className="h-10 bg-gray-200 rounded animate-pulse" />
            </div>
        </div>
    );
};

// Usage
{isLoading ? (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
            <CardSkeleton key={i} />
        ))}
    </div>
) : (
    // Actual content
)}
```

## 6. Membuat Empty State

```typescript
const EmptyState = ({ 
    icon, 
    title, 
    description, 
    actionLabel, 
    onAction 
}) => {
    return (
        <div className="flex flex-col items-center justify-center py-16">
            {/* Icon */}
            <div className="w-24 h-24 bg-gray-100 rounded-full 
                           flex items-center justify-center mb-6">
                {icon}
            </div>
            
            {/* Text */}
            <h3 className="text-xl font-bold text-gray-900 mb-2">
                {title}
            </h3>
            <p className="text-gray-600 text-center max-w-md mb-6">
                {description}
            </p>
            
            {/* Action Button */}
            {actionLabel && onAction && (
                <button
                    onClick={onAction}
                    className="px-6 py-3 bg-red-500 text-white rounded-lg
                               hover:bg-red-600 transition-colors"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
};

// Usage
{filteredData.length === 0 && (
    <EmptyState
        icon={<Search className="w-12 h-12 text-gray-400" />}
        title="Tidak Ada Hasil"
        description="Coba ubah filter atau kata kunci pencarian Anda"
        actionLabel="Reset Filter"
        onAction={resetFilters}
    />
)}
```

## 7. File Upload Component

```typescript
const FileUpload = ({ label, required, onChange, accept }) => {
    const [fileName, setFileName] = useState('');
    
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            onChange(file);
        }
    };
    
    return (
        <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">
                {label} {required && '*'}
            </label>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6
                           hover:border-red-500 transition-colors cursor-pointer">
                <input
                    type="file"
                    onChange={handleChange}
                    accept={accept}
                    className="hidden"
                    id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="flex flex-col items-center">
                        <Upload className="w-12 h-12 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">
                            {fileName || 'Klik untuk upload file'}
                        </p>
                    </div>
                </label>
            </div>
        </div>
    );
};

// Usage
<FileUpload
    label="Upload KTP"
    required
    accept="image/*,.pdf"
    onChange={(file) => setKtpFile(file)}
/>
```

## 8. WhatsApp Integration

```typescript
const WhatsAppButton = ({ message, phoneNumber }) => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 
                       bg-green-500 text-white rounded-lg
                       hover:bg-green-600 transition-colors"
        >
            <MessageCircle className="w-5 h-5" />
            <span>Chat WhatsApp</span>
        </a>
    );
};

// Usage
<WhatsAppButton
    phoneNumber="6281744817180"
    message="Halo, saya ingin berkonsultasi tentang pembiayaan"
/>
```

## 9. Auto Redirect dengan Countdown

```typescript
const SuccessPage = () => {
    const router = useRouter();
    const [countdown, setCountdown] = useState(10);
    
    useEffect(() => {
        // Countdown timer
        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    router.push('/');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        
        return () => clearInterval(timer);
    }, [router]);
    
    return (
        <div>
            <h1>Pendaftaran Berhasil!</h1>
            <p>Anda akan diarahkan dalam {countdown} detik...</p>
        </div>
    );
};
```

## 10. Responsive Grid Pattern

```typescript
// 1 column mobile, 2 tablet, 3 laptop, 4 desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {items.map(item => <Card key={item.id} {...item} />)}
</div>

// 1 column mobile, 2 tablet, 3 desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {items.map(item => <Card key={item.id} {...item} />)}
</div>

// Full width mobile, 2 columns desktop
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div>Left content</div>
    <div>Right content</div>
</div>
```
