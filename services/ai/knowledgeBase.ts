// Import data dari constants
import { DUMMY_PROGRAM_PERSIAPAN, type ProgramPersiapan } from '../../hooks/program-persiapan/constant';
import { DUMMY_PELATIHAN, type Pelatihan } from '../../hooks/pelatihan/constant';
import { DUMMY_PEMBIAYAAN, type PembiayaanScheme } from '../../hooks/pembiayaan/constant';
import { DUMMY_EMERGENCY_CONTACTS, type EmergencyContact } from '../../hooks/bantuan-darurat/constant';

// Generate knowledge base dari semua data
export const generateKnowledgeBase = (): string => {
    let knowledge = `# KNOWLEDGE BASE KERJADILUAR

## TENTANG KERJADILUAR
KerjaDiluar adalah platform yang membantu orang Indonesia bekerja di luar negeri, terutama Jepang dan Korea. Kami menyediakan program persiapan, pelatihan, pembiayaan, dan bantuan darurat.

## KONTAK INFORMASI
- Email: kontak@kerjadiluar.com
- Telepon: +62 817-4481-7180
- WhatsApp: +62 817-4481-7180
- Website: https://kerjadiluar.com

---

## 1. PROGRAM PERSIAPAN (${DUMMY_PROGRAM_PERSIAPAN.length} Program)

Program persiapan untuk membekali peserta dengan pengetahuan dan keterampilan dasar sebelum mengikuti pelatihan lanjutan.

### Daftar Program:
`;

    // Add Program Persiapan details
    DUMMY_PROGRAM_PERSIAPAN.forEach((program: ProgramPersiapan, index: number) => {
        knowledge += `
${index + 1}. **${program.name}**
   - Kategori: ${program.category}
   - Level: ${program.level}
   - Durasi: ${program.duration}
   - Modul: ${program.moduleCount} modul
   - Biaya: ${program.isFree ? 'GRATIS' : 'Berbayar'}
   - Deskripsi: ${program.description}
`;
    });

    knowledge += `
### Kategori Program Persiapan:
- **Bahasa**: Program pembelajaran bahasa asing (Jepang, Korea, Inggris)
- **Teknis**: Keterampilan teknis dan teknologi
- **Soft Skill**: Pengembangan kemampuan interpersonal

### Level Program:
- **Pemula**: Untuk yang baru memulai
- **Menengah**: Sudah memiliki dasar
- **Lanjutan**: Untuk yang sudah berpengalaman

---

## 2. PELATIHAN (${DUMMY_PELATIHAN.length} Pelatihan Aktif)

Pelatihan terjadwal dengan instruktur berpengalaman, mencakup bahasa, teknis, dan budaya kerja.

### Daftar Pelatihan:
`;

    // Add Pelatihan details
    DUMMY_PELATIHAN.forEach((pelatihan: Pelatihan, index: number) => {
        const percentage = (pelatihan.enrolled / pelatihan.capacity) * 100;
        const status = percentage >= 100 ? 'PENUH' : percentage >= 90 ? 'HAMPIR PENUH' : 'TERSEDIA';
        
        knowledge += `
${index + 1}. **${pelatihan.name}**
   - Kategori: ${pelatihan.category}
   - Instruktur: ${pelatihan.instructor}
   - Durasi: ${pelatihan.duration}
   - Jadwal: ${pelatihan.schedule}
   - Kapasitas: ${pelatihan.enrolled}/${pelatihan.capacity} peserta (${percentage.toFixed(0)}% - ${status})
   - Rating: ${pelatihan.rating}/5.0
   - Biaya: ${pelatihan.isFree ? 'GRATIS' : 'Berbayar'}
   - Deskripsi: ${pelatihan.description}
`;
    });

    knowledge += `
### Kategori Pelatihan:
- **Bahasa**: Pelatihan bahasa asing intensif
- **Teknis**: Keterampilan teknis spesifik
- **Budaya**: Pemahaman budaya kerja luar negeri

### Status Pendaftaran:
- TERSEDIA: Masih banyak slot tersedia
- HAMPIR PENUH: Kuota tinggal sedikit (≥90%)
- PENUH: Tidak bisa mendaftar

---

## 3. PEMBIAYAAN (${DUMMY_PEMBIAYAAN.length} Skema)

Berbagai pilihan skema pembiayaan untuk memudahkan mengikuti program tanpa khawatir biaya.

### Daftar Skema Pembiayaan:
`;

    // Add Pembiayaan details
    DUMMY_PEMBIAYAAN.forEach((scheme: PembiayaanScheme, index: number) => {
        knowledge += `
${index + 1}. **${scheme.name}** (${scheme.badgeLabel})
   - Range Nominal: ${scheme.minAmount} - ${scheme.maxAmount}
   - Deskripsi: ${scheme.description}
   - Syarat & Ketentuan:
${scheme.requirements.map((req: string) => `     • ${req}`).join('\n')}
`;
    });

    knowledge += `
### Perbandingan Skema:
- **Cicilan**: Bunga rendah, untuk yang memiliki penghasilan tetap
- **Beasiswa**: Tanpa bunga, untuk yang berprestasi dan kurang mampu
- **Sponsor Perusahaan**: Full sponsor, untuk yang sudah ada kontrak kerja

---

## 4. BANTUAN DARURAT (24/7)

Layanan bantuan darurat untuk situasi mendesak.

### Kontak Darurat:
`;

    // Add Emergency Contacts
    DUMMY_EMERGENCY_CONTACTS.forEach((contact: EmergencyContact, index: number) => {
        knowledge += `
${index + 1}. **${contact.type}** ${contact.is24Hours ? '(24/7)' : ''}
   - CS: ${contact.csName} (${contact.specialization})
   - Telepon: ${contact.phoneNumber}
   - WhatsApp: +${contact.whatsappNumber}
   - Jam Operasional: ${contact.operatingHours}
   - Kapan Menghubungi: ${contact.description}
`;
    });

    knowledge += `
---

## PROSEDUR PENDAFTARAN

### Langkah-langkah:
1. Pilih program/pelatihan yang sesuai
2. Klik tombol "Daftar"
3. Isi formulir pendaftaran:
   - Data Diri (nama, email, telepon, pendidikan)
   - Preferensi (jadwal, motivasi)
   - Konfirmasi
4. Submit formulir
5. Tim kami akan menghubungi Anda dalam 1-2 hari kerja

### Syarat Umum:
- Minimal usia 18 tahun
- Pendidikan minimal SMA/sederajat
- Sehat jasmani dan rohani
- Memiliki motivasi kuat untuk bekerja di luar negeri
- Bersedia mengikuti seluruh program pelatihan

---

## FAQ UMUM

### Q: Berapa lama durasi program?
A: Tergantung program yang dipilih, berkisar dari 1-6 bulan.

### Q: Apakah ada jaminan penempatan kerja?
A: Kami membantu proses hingga penempatan, namun keputusan akhir ada di perusahaan.

### Q: Negara mana saja yang tersedia?
A: Fokus utama kami adalah Jepang dan Korea.

### Q: Bagaimana cara pembayaran?
A: Bisa cash, cicilan, beasiswa, atau sponsor perusahaan.

### Q: Apakah bisa refund?
A: Kebijakan refund tergantung program dan timing, hubungi CS untuk detail.

---

## BATASAN TOPIK

AI Assistant HANYA menjawab pertanyaan tentang:
✓ Program Persiapan
✓ Pelatihan
✓ Pembiayaan
✓ Bantuan Darurat
✓ Prosedur Pendaftaran
✓ Kontak Informasi
✓ Kerja di Jepang/Korea

AI Assistant TIDAK menjawab pertanyaan tentang:
✗ Politik
✗ Agama
✗ Topik sensitif lainnya
✗ Hal-hal di luar layanan KerjaDiluar

Jika pertanyaan di luar scope, arahkan ke CS manusia.
`;

    return knowledge;
};

// Export knowledge base
export const KNOWLEDGE_BASE = generateKnowledgeBase();
