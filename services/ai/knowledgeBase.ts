// Static knowledge base — no dependency on dummy constants
// Program data now comes from database via API

export const generateKnowledgeBase = (): string => {
    return `# KNOWLEDGE BASE KERJADILUAR

## TENTANG KERJADILUAR
KerjaDiluar adalah platform yang membantu orang Indonesia bekerja di luar negeri, terutama Jepang dan Korea. Kami menyediakan program persiapan, pelatihan, pembiayaan, dan bantuan darurat.

## KONTAK INFORMASI
- Email: kontak@kerjadiluar.com
- Telepon: +62 817-4481-7180
- WhatsApp: +62 817-4481-7180
- Website: https://kerjadiluar.com

---

## 1. PROGRAM PERSIAPAN (6 Program)

### Kategori:
- **Bahasa**: Jepang (N4), Korea
- **Teknis**: Manufaktur, Mekatronika & Otomasi
- **Soft Skill**: Komunikasi Lintas Budaya, Etos Kerja

### Level: Pemula, Menengah, Lanjutan
### 4 program GRATIS, 2 program berbayar

---

## 2. PELATIHAN

Pelatihan terjadwal dengan instruktur berpengalaman, mencakup bahasa, teknis, dan budaya kerja.

### Kategori:
- **Bahasa**: Pelatihan bahasa asing intensif
- **Teknis**: Keterampilan teknis spesifik
- **Budaya**: Pemahaman budaya kerja luar negeri

---

## 3. PEMBIAYAAN (3 Skema)

1. **Cicilan** - Bunga rendah, Rp 1jt - 50jt
2. **Beasiswa** - Tanpa bunga, Rp 5jt - 100jt
3. **Sponsor Perusahaan** - Full sponsor

---

## 4. BANTUAN DARURAT (24/7)

Layanan bantuan darurat untuk situasi mendesak.
- Darurat Medis, Masalah Hukum, Kecelakaan Kerja
- Kehilangan Dokumen, Kekerasan/Eksploitasi
- WhatsApp: +6281744817180

---

## PROSEDUR PENDAFTARAN

1. Pilih program/pelatihan yang sesuai
2. Klik tombol "Daftar"
3. Isi formulir pendaftaran
4. Submit formulir
5. Tim kami akan menghubungi dalam 1-2 hari kerja

### Syarat Umum:
- Minimal usia 18 tahun
- Pendidikan minimal SMA/sederajat
- Sehat jasmani dan rohani
- Memiliki motivasi kuat

---

## BATASAN TOPIK

AI Assistant HANYA menjawab pertanyaan tentang:
✓ Program Persiapan, Pelatihan, Pembiayaan, Bantuan Darurat
✓ Prosedur Pendaftaran, Kontak Informasi, Kerja di Jepang/Korea

Jika pertanyaan di luar scope, arahkan ke CS manusia.
`;
};

export const KNOWLEDGE_BASE = generateKnowledgeBase();
