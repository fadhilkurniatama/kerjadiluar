# AI Service Documentation

## Overview

AI Service untuk chatbot bantuan darurat KerjaDiluar dengan dukungan multiple providers dan knowledge base lengkap yang mencakup semua data program, pelatihan, dan pembiayaan.

## Features

### 1. Multiple AI Providers
- ✅ OpenAI (ChatGPT)
- ✅ Anthropic (Claude)
- ✅ Google Gemini
- ✅ Local/Rule-based (fallback)

### 2. Complete Knowledge Base
AI memiliki akses ke semua data real-time:
- **6 Program Persiapan** (Bahasa, Teknis, Soft Skill)
- **8 Pelatihan Aktif** (dengan jadwal, instruktur, kapasitas)
- **3 Skema Pembiayaan** (Cicilan, Beasiswa, Sponsor)
- **5 Kontak Darurat** (24/7 support)

### 3. Scope Validation
AI hanya menjawab pertanyaan yang relevan:
- ✅ Program Persiapan, Pelatihan, Pembiayaan
- ✅ Bantuan Darurat, Prosedur Pendaftaran
- ✅ Kerja di Jepang/Korea
- ❌ Politik, Agama, Topik Sensitif

### 4. Smart Responses
- Greeting detection
- Category-specific answers (bahasa, teknis, budaya)
- Schedule information with real-time availability
- Emergency prioritization
- Contact information

## File Structure

```
services/ai/
├── index.ts              # Export point
├── config.ts             # Configuration & System Prompt
├── aiService.ts          # Main service class
└── knowledgeBase.ts      # Data aggregation
```

## Setup

### 1. Choose AI Provider

Edit `.env` or `.env.local`:

```env
# For OpenAI (ChatGPT)
NEXT_PUBLIC_AI_PROVIDER=openai
NEXT_PUBLIC_OPENAI_API_KEY=sk-...

# For Anthropic (Claude)
NEXT_PUBLIC_AI_PROVIDER=anthropic
NEXT_PUBLIC_ANTHROPIC_API_KEY=sk-ant-...

# For Google Gemini
NEXT_PUBLIC_AI_PROVIDER=gemini
NEXT_PUBLIC_GEMINI_API_KEY=AIza...

# For Local (Rule-based) - FREE & DEFAULT
NEXT_PUBLIC_AI_PROVIDER=local
```

### 2. Get API Keys (Optional)

**OpenAI (ChatGPT):**
1. Sign up at https://platform.openai.com/
2. Create API key at https://platform.openai.com/api-keys
3. Copy key to `.env`

**Anthropic (Claude):**
1. Sign up at https://console.anthropic.com/
2. Create API key
3. Copy key to `.env`

**Google Gemini:**
1. Sign up at https://makersuite.google.com/
2. Create API key at https://makersuite.google.com/app/apikey
3. Copy key to `.env`

## Usage

### Basic Usage

```typescript
import { aiService } from '@/services/ai';

const response = await aiService.chat([
  { role: 'user', content: 'Apa saja program persiapan yang tersedia?' }
]);
```

### With Conversation History

```typescript
const messages = [
  { role: 'user', content: 'Halo' },
  { role: 'assistant', content: 'Halo! Ada yang bisa saya bantu?' },
  { role: 'user', content: 'Berapa biaya program bahasa Jepang?' }
];

const response = await aiService.chat(messages);
```

### Integration in BantuanDaruratModule

```typescript
const handleSendMessage = async () => {
  const userMessage = { role: 'user', content: input };
  setMessages(prev => [...prev, userMessage]);
  setIsTyping(true);

  try {
    const response = await aiService.chat([...messages, userMessage]);
    const aiMessage = { role: 'assistant', content: response };
    setMessages(prev => [...prev, aiMessage]);
  } catch (error) {
    // Error handling
  } finally {
    setIsTyping(false);
  }
};
```

## Knowledge Base

### Data Sources

Knowledge base automatically aggregates data from:

1. **Program Persiapan** (`hooks/program-persiapan/constant.ts`)
   - 6 programs (Bahasa, Teknis, Soft Skill)
   - Details: name, category, level, duration, modules, price

2. **Pelatihan** (`hooks/pelatihan/constant.ts`)
   - 8 active trainings
   - Details: instructor, schedule, capacity, rating, enrollment status

3. **Pembiayaan** (`hooks/pembiayaan/constant.ts`)
   - 3 financing schemes
   - Details: requirements, amount range, terms

4. **Bantuan Darurat** (`hooks/bantuan-darurat/constant.ts`)
   - 5 emergency contacts
   - Details: CS name, specialization, phone, WhatsApp, hours

### Auto-Update

Knowledge base automatically updates when you modify any constant file. No manual updates needed!

## System Prompt

The AI is instructed to:

1. **Use Knowledge Base**: Answer based on actual data
2. **Validate Scope**: Reject off-topic questions politely
3. **Prioritize Safety**: Emergency situations first
4. **Be Helpful**: Friendly, professional Indonesian
5. **Redirect When Needed**: To human CS if uncertain

Full system prompt includes:
- Complete knowledge base content
- Detailed instructions for answering
- Scope validation rules
- Emergency protocols
- Contact information

## Local/Rule-based Responses

### Supported Patterns

1. **Greetings**: halo, hai, selamat, pagi, siang, sore, malam
2. **Program Persiapan**: 
   - General info
   - By category (bahasa, teknis, soft skill)
3. **Pelatihan**:
   - General info
   - Schedule queries with real-time availability
4. **Pembiayaan**: biaya, cicilan, beasiswa, sponsor, bayar, harga
5. **Darurat**: darurat, emergency, bantuan, help, tolong, urgent
6. **Kontak**: kontak, hubungi, telepon, whatsapp, email, cs
7. **Jepang/Korea**: jepang, japan, korea, negara
8. **Pendaftaran**: daftar, registrasi, mendaftar, ikut, join
9. **Syarat**: syarat, persyaratan, requirement, kriteria
10. **Durasi**: berapa lama, durasi, waktu
11. **Gratis**: gratis, free, tanpa biaya
12. **Thank You**: terima kasih, thanks, makasih
13. **Goodbye**: bye, dadah, sampai jumpa
14. **Confused**: bingung, tidak mengerti, tidak paham, kurang jelas
15. **Out of Scope**: Politik, agama, topik sensitif (rejected)
16. **Unclear Question**: Pertanyaan tidak relevan (ask for clarification)

### Example Responses

#### Program Persiapan Query
```
User: "Apa saja program persiapan bahasa?"

AI: "Program Bahasa kami (3 program):

1. Persiapan Bahasa Jepang Level N4
   • Durasi: 3 Bulan
   • Level: Menengah
   • Biaya: Berbayar

2. Percakapan Bahasa Korea Sehari-hari
   • Durasi: 2 Bulan
   • Level: Pemula
   • Biaya: GRATIS

[...]

Ingin mendaftar program bahasa? Klik tombol 'Daftar' di halaman Program Persiapan!"
```

#### Pelatihan Schedule Query
```
User: "Kapan jadwal pelatihan?"

AI: "Jadwal Pelatihan April - Juni 2026:

1. Pelatihan Bahasa Jepang Intensif
   📅 15 Apr - 12 Mei 2026
   👥 28/30 peserta 🟡 HAMPIR PENUH
   ⭐ 4.8/5.0

2. Bahasa Korea untuk Pemula
   📅 20 Apr - 10 Mei 2026
   👥 18/25 peserta 🟢 TERSEDIA
   ⭐ 4.7/5.0

[...]

Daftar sekarang sebelum kuota penuh!"
```

#### Pembiayaan Query
```
User: "Bagaimana cara pembiayaan?"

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

#### Out of Scope Query
```
User: "Siapa presiden Indonesia?"

AI: "Maaf, saya tidak bisa membantu dengan topik tersebut. Saya hanya dapat menjawab pertanyaan seputar:

✓ Program Persiapan
✓ Pelatihan
✓ Pembiayaan
✓ Bantuan Darurat
✓ Prosedur Pendaftaran
✓ Kerja di Jepang/Korea

Untuk pertanyaan lain, silakan hubungi CS kami:
📞 +62 817-4481-7180
📧 kontak@kerjadiluar.com"
```

#### Unclear Question
```
User: "asdfghjkl"

AI: "Maaf, saya kurang memahami pertanyaan Anda. Saya adalah AI Assistant KerjaDiluar yang dapat membantu dengan:

📚 Program Persiapan (Bahasa, Teknis, Soft Skill)
📅 Pelatihan (Jadwal, Instruktur, Pendaftaran)
💰 Pembiayaan (Cicilan, Beasiswa, Sponsor)
🚨 Bantuan Darurat (24/7)
📝 Prosedur Pendaftaran
🌏 Informasi Kerja di Jepang/Korea

Bisakah Anda menjelaskan lebih spesifik apa yang ingin Anda tanyakan? Atau hubungi CS kami untuk bantuan lebih lanjut:
📞 +62 817-4481-7180
💬 WhatsApp: +62 817-4481-7180
📧 kontak@kerjadiluar.com"
```

#### Confused User
```
User: "Saya bingung, tidak mengerti"

AI: "Tidak masalah, saya akan coba jelaskan dengan lebih sederhana 😊

KerjaDiluar membantu Anda bekerja di luar negeri (Jepang & Korea) dengan:

1️⃣ Program Persiapan - Belajar bahasa & skill dasar
2️⃣ Pelatihan - Training dengan instruktur
3️⃣ Pembiayaan - Bantuan biaya (cicilan/beasiswa)

Apa yang ingin Anda ketahui lebih detail? Atau saya bisa hubungkan Anda dengan CS kami:
📞 +62 817-4481-7180
💬 WhatsApp: +62 817-4481-7180"
```

#### Thank You
```
User: "Terima kasih"

AI: "Sama-sama! Senang bisa membantu Anda 😊

Jika ada pertanyaan lain tentang Program Persiapan, Pelatihan, atau Pembiayaan, jangan ragu untuk bertanya.

Semoga sukses dalam perjalanan Anda untuk bekerja di luar negeri! 🌏"
```

## Testing

### Test Queries

1. **Greeting**: "Halo"
2. **Program Info**: "Apa saja program persiapan?"
3. **Specific Category**: "Program bahasa apa yang tersedia?"
4. **Schedule**: "Kapan jadwal pelatihan?"
5. **Financing**: "Bagaimana cara pembiayaan?"
6. **Emergency**: "Saya butuh bantuan darurat"
7. **Contact**: "Bagaimana cara menghubungi CS?"
8. **Free Programs**: "Program apa yang gratis?"
9. **Duration**: "Berapa lama program bahasa Jepang?"
10. **Out of Scope**: "Siapa presiden Indonesia?" (should reject)
11. **Unclear Question**: "asdfghjkl" (should ask for clarification)
12. **Confused**: "Saya bingung" (should explain simply)
13. **Thank You**: "Terima kasih" (should respond politely)
14. **Goodbye**: "Sampai jumpa" (should say goodbye)

### Expected Behavior

- ✅ Answers with specific data from knowledge base
- ✅ Provides detailed information (names, dates, prices, availability)
- ✅ Rejects off-topic questions politely (politik, agama, dll)
- ✅ Asks for clarification when question is unclear
- ✅ Explains simply when user is confused
- ✅ Prioritizes emergency situations
- ✅ Redirects to human CS when uncertain
- ✅ Uses friendly, professional Indonesian
- ✅ Responds to thank you and goodbye appropriately

## Performance

- **Local Mode**: ~1 second response time (simulated thinking)
- **External Providers**: 2-5 seconds (depends on API)
- **Fallback**: Instant (if external provider fails)
- **Knowledge Base**: Auto-updates from constants (no delay)

## Cost Estimation

### OpenAI (GPT-3.5-turbo):
- ~$0.002 per 1K tokens
- Average chat: ~500 tokens = $0.001
- 1000 chats = ~$1

### Anthropic (Claude):
- ~$0.008 per 1K tokens
- Average chat: ~500 tokens = $0.004
- 1000 chats = ~$4

### Gemini:
- Free tier: 60 requests/minute
- Paid: ~$0.00025 per 1K tokens

### Local:
- **FREE** - No API costs
- Instant response
- Perfect for demo/testing
- Full knowledge base access

## Error Handling

```typescript
try {
  const response = await aiService.chat(messages);
} catch (error) {
  // Automatically falls back to local rule-based response
  console.error('AI Service Error:', error);
}
```

## Maintenance

### Updating Knowledge Base

Knowledge base automatically updates when you modify:
- `hooks/program-persiapan/constant.ts`
- `hooks/pelatihan/constant.ts`
- `hooks/pembiayaan/constant.ts`
- `hooks/bantuan-darurat/constant.ts`

No manual updates needed in AI service!

### Adding New Response Patterns

Edit `aiService.ts` → `getFallbackResponse()`:

```typescript
// Add new pattern
if (msg.match(/your-pattern/)) {
  // Use data from DUMMY_* constants
  return 'Your response with actual data';
}
```

### Updating System Prompt

Edit `config.ts` → `SYSTEM_PROMPT`:

```typescript
export const SYSTEM_PROMPT = `
Your custom instructions...
${KNOWLEDGE_BASE}
...
`;
```

## Best Practices

1. **Start with Local Mode** for testing (free & instant)
2. **Use OpenAI** for production (balance cost/quality)
3. **Use Claude** for complex conversations
4. **Monitor API usage** to avoid overage
5. **Implement rate limiting** to prevent abuse
6. **Keep knowledge base updated** by maintaining constants
7. **Test scope validation** to ensure AI stays on topic

## Troubleshooting

### "AI Service Error"
- Check API key validity
- Check internet connection
- Check API quota/billing
- System automatically falls back to local mode

### Slow Response
- Check network latency
- Consider using local mode for instant response
- Monitor API provider status

### Wrong/Outdated Responses
- Update data in constant files (auto-syncs to knowledge base)
- Update SYSTEM_PROMPT in config.ts
- Add more context to conversation
- Fine-tune provider settings

### Out of Scope Responses
- Check `isValidScope()` method in aiService.ts
- Add keywords to outOfScopeKeywords array
- Update scope validation rules

## Future Enhancements

1. **Context Memory**: Remember previous conversations across sessions
2. **Personalization**: Adapt responses based on user profile
3. **Multi-language**: Support English, Japanese, Korean
4. **Voice Input**: Speech-to-text integration
5. **Sentiment Analysis**: Detect urgency/emotion
6. **Analytics**: Track common questions and user satisfaction
7. **Streaming**: Real-time response streaming
8. **Fine-tuning**: Custom model training on KerjaDiluar data

## Architecture

```
services/ai/
├── config.ts              # Configuration & System Prompt with Knowledge Base
├── aiService.ts           # Main AI Service with scope validation
├── knowledgeBase.ts       # Auto-generated from constants
└── index.ts               # Exports

Flow:
User Input → Scope Validation → Provider Selection → Knowledge Base → Response

Data Flow:
Constants → Knowledge Base → System Prompt → AI Response
```

## Contact

For questions about AI Service:
- Email: kontak@kerjadiluar.com
- Phone: +62 817-4481-7180
- WhatsApp: +62 817-4481-7180

---

Last Updated: March 11, 2026
Version: 2.0 (with Complete Knowledge Base Integration)
