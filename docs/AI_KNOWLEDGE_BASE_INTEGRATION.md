# AI Knowledge Base Integration - Complete

## Summary

AI chatbot sekarang memiliki akses lengkap ke semua data program, pelatihan, dan pembiayaan. AI dapat menjawab pertanyaan spesifik dengan data real-time dan menolak pertanyaan di luar scope.

## What Was Done

### 1. Created Knowledge Base System (`knowledgeBase.ts`)

File ini mengagregasi semua data dari constants:

```typescript
import { DUMMY_PROGRAM_PERSIAPAN } from '../../hooks/program-persiapan/constant';
import { DUMMY_PELATIHAN } from '../../hooks/pelatihan/constant';
import { DUMMY_PEMBIAYAAN } from '../../hooks/pembiayaan/constant';
import { DUMMY_EMERGENCY_CONTACTS } from '../../hooks/bantuan-darurat/constant';

export const KNOWLEDGE_BASE = generateKnowledgeBase();
```

**Content includes:**
- 6 Program Persiapan (nama, kategori, level, durasi, modul, biaya)
- 8 Pelatihan (instruktur, jadwal, kapasitas, rating, status)
- 3 Skema Pembiayaan (syarat, range nominal, ketentuan)
- 5 Kontak Darurat (CS, spesialisasi, telepon, WhatsApp, jam operasional)
- Prosedur pendaftaran lengkap
- FAQ umum
- Batasan topik (scope validation)

### 2. Updated System Prompt (`config.ts`)

System prompt sekarang include complete knowledge base:

```typescript
import { KNOWLEDGE_BASE } from './knowledgeBase';

export const SYSTEM_PROMPT = `
Anda adalah AI Assistant untuk KerjaDiluar...

${KNOWLEDGE_BASE}

## INSTRUKSI PENTING
- Gunakan knowledge base untuk jawaban spesifik
- Validasi scope pertanyaan
- Prioritaskan keselamatan untuk darurat
- Redirect ke CS jika tidak yakin
`;
```

### 3. Enhanced AI Service (`aiService.ts`)

Added features:
- **Scope Validation**: Reject politik, agama, topik sensitif
- **Smart Responses**: 11+ response patterns dengan data real
- **Category Detection**: Bahasa, teknis, soft skill
- **Schedule Info**: Real-time availability status
- **Emergency Priority**: Detect urgent situations

**New Response Patterns:**
1. Greeting (with service overview)
2. Program Persiapan - General
3. Program Persiapan - Bahasa (list actual programs)
4. Program Persiapan - Teknis (list actual programs)
5. Pelatihan - General
6. Pelatihan - Jadwal (with real-time status)
7. Pembiayaan (3 schemes with details)
8. Darurat (5 contacts with specialization)
9. Kontak (email, phone, WhatsApp, hours)
10. Jepang/Korea (country-specific info)
11. Pendaftaran (step-by-step process)
12. Syarat (requirements by program type)
13. Durasi (duration by category)
14. Gratis (list all free programs)

### 4. Updated Documentation (`AI_SERVICE.md`)

Complete documentation with:
- Knowledge base architecture
- Data sources and auto-update
- Example queries and responses
- Testing guidelines
- Maintenance instructions

## Data Integration

### Program Persiapan (6 programs)

```
1. Persiapan Bahasa Jepang Level N4 (3 Bulan, Menengah, Berbayar)
2. Percakapan Bahasa Korea Sehari-hari (2 Bulan, Pemula, GRATIS)
3. Teknisi Manufaktur Dasar (2 Bulan, Pemula, GRATIS)
4. Sistem Mekatronika & Otomasi (3 Bulan, Menengah, Berbayar)
5. Komunikasi Lintas Budaya (1 Bulan, Menengah, GRATIS)
6. Etos Kerja & Adaptasi Budaya (1 Bulan, Pemula, GRATIS)
```

### Pelatihan (8 trainings)

```
1. Pelatihan Bahasa Jepang Intensif (15 Apr - 12 Mei, 28/30, 🟡 HAMPIR PENUH)
2. Bahasa Korea untuk Pemula (20 Apr - 10 Mei, 18/25, 🟢 TERSEDIA)
3. Teknik Welding & Fabrikasi (22 Apr - 2 Jun, 12/20, 🟢 TERSEDIA)
4. Operator Mesin CNC (25 Apr - 29 Mei, 14/15, 🟡 HAMPIR PENUH)
5. Budaya Kerja Jepang (18 Apr - 1 Mei, 32/35, 🟡 HAMPIR PENUH)
6. Adaptasi Budaya Korea (19 Apr - 2 Mei, 22/30, 🟢 TERSEDIA)
7. Bahasa Inggris Bisnis (21 Apr - 18 Mei, 24/30, 🟢 TERSEDIA)
8. Electrical Maintenance (23 Apr - 27 Mei, 16/20, 🟢 TERSEDIA)
```

### Pembiayaan (3 schemes)

```
1. Cicilan (Rp 1jt - 50jt, Bunga Rendah)
2. Beasiswa (Rp 5jt - 100jt, Tanpa Bunga)
3. Sponsor Perusahaan (Rp 10jt - Unlimited, Full Sponsor)
```

### Bantuan Darurat (5 contacts)

```
1. Darurat Medis (24/7)
2. Masalah Hukum (24/7)
3. Kecelakaan Kerja (24/7)
4. Kehilangan Dokumen (24/7)
5. Kekerasan/Eksploitasi (24/7)
```

## Example Conversations

### Example 1: Program Query

```
User: "Program bahasa apa yang tersedia?"

AI: "Program Bahasa kami (3 program):

1. Persiapan Bahasa Jepang Level N4
   • Durasi: 3 Bulan
   • Level: Menengah
   • Biaya: Berbayar

2. Percakapan Bahasa Korea Sehari-hari
   • Durasi: 2 Bulan
   • Level: Pemula
   • Biaya: GRATIS

3. Bahasa Inggris Bisnis (via Pelatihan)
   • Durasi: 4 Minggu
   • Instruktur: Sarah Johnson
   • Biaya: GRATIS

Ingin mendaftar program bahasa? Klik tombol 'Daftar' di halaman Program Persiapan!"
```

### Example 2: Schedule Query

```
User: "Kapan jadwal pelatihan bahasa Jepang?"

AI: "Jadwal Pelatihan April - Juni 2026:

1. Pelatihan Bahasa Jepang Intensif
   📅 15 Apr - 12 Mei 2026
   👥 28/30 peserta 🟡 HAMPIR PENUH
   ⭐ 4.8/5.0
   👨‍🏫 Instruktur: Tanaka Sensei

Daftar sekarang sebelum kuota penuh!"
```

### Example 3: Financing Query

```
User: "Saya tidak punya uang, bisa ikut program?"

AI: "Kami menawarkan 3 skema pembiayaan untuk memudahkan Anda:

1. 💳 Cicilan (Bunga Rendah)
   • Range: Rp 1jt - 50jt
   • Untuk yang punya penghasilan tetap
   • Proses cepat & mudah

2. 🎓 Beasiswa (Tanpa Bunga)
   • Range: Rp 5jt - 100jt
   • Untuk berprestasi & kurang mampu
   • Butuh essay & rekomendasi

3. 🏢 Sponsor Perusahaan (Full Sponsor)
   • Range: Rp 10jt - Unlimited
   • Full ditanggung perusahaan
   • Butuh kontrak kerja

Skema mana yang sesuai dengan kondisi Anda?"
```

### Example 4: Out of Scope

```
User: "Siapa presiden Indonesia?"

AI: "Maaf, saya hanya bisa membantu pertanyaan seputar layanan KerjaDiluar (Program Persiapan, Pelatihan, Pembiayaan, dan Bantuan Darurat). Untuk pertanyaan lain, silakan hubungi CS kami di +62 817-4481-7180 atau email kontak@kerjadiluar.com"
```

## Scope Validation

AI will REJECT questions about:
- ❌ Politik (politik, pemilu, partai)
- ❌ Agama (islam, kristen, hindu, buddha)
- ❌ Topik Sensitif (sex, porno, judi)
- ❌ Anything outside KerjaDiluar services

AI will ACCEPT questions about:
- ✅ Program Persiapan
- ✅ Pelatihan
- ✅ Pembiayaan
- ✅ Bantuan Darurat
- ✅ Prosedur Pendaftaran
- ✅ Kerja di Jepang/Korea

## Auto-Update Feature

Knowledge base automatically updates when you modify:
- `hooks/program-persiapan/constant.ts`
- `hooks/pelatihan/constant.ts`
- `hooks/pembiayaan/constant.ts`
- `hooks/bantuan-darurat/constant.ts`

**No manual updates needed!**

## Testing Checklist

- [x] AI responds with actual program names
- [x] AI provides real schedule dates
- [x] AI shows correct pricing information
- [x] AI displays real-time availability status
- [x] AI rejects out-of-scope questions
- [x] AI prioritizes emergency situations
- [x] AI redirects to CS when uncertain
- [x] Knowledge base auto-updates from constants
- [x] No TypeScript errors
- [x] Documentation complete

## Files Modified

1. ✅ `services/ai/knowledgeBase.ts` - Created
2. ✅ `services/ai/config.ts` - Updated with knowledge base
3. ✅ `services/ai/aiService.ts` - Enhanced with scope validation & smart responses
4. ✅ `docs/AI_SERVICE.md` - Complete documentation
5. ✅ `docs/AI_KNOWLEDGE_BASE_INTEGRATION.md` - This file

## Next Steps (Optional Enhancements)

1. **Conversation Memory**: Store chat history in localStorage
2. **User Preferences**: Remember user's interests
3. **Analytics**: Track common questions
4. **Multi-language**: Add English, Japanese, Korean
5. **Voice Input**: Speech-to-text integration
6. **Sentiment Analysis**: Detect user emotion/urgency
7. **A/B Testing**: Test different response styles
8. **Fine-tuning**: Train custom model on KerjaDiluar data

## Support

For questions or issues:
- Email: kontak@kerjadiluar.com
- Phone: +62 817-4481-7180
- WhatsApp: +62 817-4481-7180

---

**Status**: ✅ COMPLETE
**Date**: March 11, 2026
**Version**: 2.0
