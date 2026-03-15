import { AI_CONFIG, SYSTEM_PROMPT } from './config';
import { DUMMY_PROGRAM_PERSIAPAN } from '../../hooks/program-persiapan/constant';
import { DUMMY_PELATIHAN } from '../../hooks/pelatihan/constant';
import { DUMMY_PEMBIAYAAN } from '../../hooks/pembiayaan/constant';

export interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export class AIService {
    private provider: string;

    constructor() {
        this.provider = AI_CONFIG.provider;
    }

    async chat(messages: ChatMessage[]): Promise<string> {
        try {
            switch (this.provider) {
                case 'openai':
                    return await this.chatWithOpenAI(messages);
                case 'anthropic':
                    return await this.chatWithAnthropic(messages);
                case 'gemini':
                    return await this.chatWithGemini(messages);
                default:
                    return await this.chatWithLocal(messages);
            }
        } catch (error) {
            console.error('AI Service Error:', error);
            return this.getFallbackResponse(messages[messages.length - 1].content);
        }
    }

    // Validate if question is within scope
    private isValidScope(userMessage: string): boolean {
        const msg = userMessage.toLowerCase();
        
        // Out of scope topics
        const outOfScopeKeywords = [
            'politik', 'political', 'pemilu', 'pilpres', 'partai', 'presiden', 'menteri',
            'agama', 'religion', 'islam', 'kristen', 'hindu', 'buddha', 'katolik',
            'sex', 'seks', 'porno', 'judi', 'gambling', 'togel',
            'saham', 'crypto', 'bitcoin', 'trading', 'forex',
            'resep', 'masak', 'makanan', 'restoran',
            'film', 'movie', 'drama', 'musik', 'lagu',
            'sepak bola', 'football', 'basket', 'olahraga',
        ];
        
        // Check if contains out of scope keywords
        for (const keyword of outOfScopeKeywords) {
            if (msg.includes(keyword)) {
                return false;
            }
        }
        
        return true;
    }

    // Check if question is relevant to KerjaDiluar services
    private isRelevantQuestion(userMessage: string): boolean {
        const msg = userMessage.toLowerCase();
        
        // Relevant keywords
        const relevantKeywords = [
            // Services
            'program', 'pelatihan', 'training', 'pembiayaan', 'biaya', 'cicilan', 'beasiswa',
            'sponsor', 'darurat', 'emergency', 'bantuan',
            // Languages
            'bahasa', 'jepang', 'japan', 'korea', 'korean', 'inggris', 'english',
            // Skills
            'teknis', 'soft skill', 'komunikasi', 'budaya', 'etos kerja',
            // Actions
            'daftar', 'registrasi', 'mendaftar', 'ikut', 'join',
            'syarat', 'persyaratan', 'requirement',
            'jadwal', 'schedule', 'kapan', 'when',
            'durasi', 'lama', 'waktu',
            'gratis', 'free',
            // Contact
            'kontak', 'hubungi', 'telepon', 'whatsapp', 'email', 'cs',
            // Countries
            'luar negeri', 'overseas', 'abroad',
            // Greetings (always relevant)
            'halo', 'hai', 'hello', 'hi', 'selamat', 'pagi', 'siang', 'sore', 'malam',
            'terima kasih', 'thanks', 'thank you',
        ];
        
        // Check if contains any relevant keyword
        for (const keyword of relevantKeywords) {
            if (msg.includes(keyword)) {
                return true;
            }
        }
        
        return false;
    }

    // OpenAI (ChatGPT) Integration
    private async chatWithOpenAI(messages: ChatMessage[]): Promise<string> {
        const response = await fetch(AI_CONFIG.openai.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${AI_CONFIG.openai.apiKey}`,
            },
            body: JSON.stringify({
                model: AI_CONFIG.openai.model,
                messages: [
                    { role: 'system', content: SYSTEM_PROMPT },
                    ...messages,
                ],
                temperature: 0.7,
                max_tokens: 500,
            }),
        });

        const data = await response.json();
        return data.choices[0].message.content;
    }

    // Anthropic (Claude) Integration
    private async chatWithAnthropic(messages: ChatMessage[]): Promise<string> {
        const response = await fetch(AI_CONFIG.anthropic.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': AI_CONFIG.anthropic.apiKey,
                'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify({
                model: AI_CONFIG.anthropic.model,
                max_tokens: 500,
                system: SYSTEM_PROMPT,
                messages: messages.filter(m => m.role !== 'system'),
            }),
        });

        const data = await response.json();
        return data.content[0].text;
    }

    // Google Gemini Integration
    private async chatWithGemini(messages: ChatMessage[]): Promise<string> {
        const prompt = messages.map(m => m.content).join('\n');
        
        const response = await fetch(
            `${AI_CONFIG.gemini.endpoint}?key=${AI_CONFIG.gemini.apiKey}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `${SYSTEM_PROMPT}\n\n${prompt}`
                        }]
                    }]
                }),
            }
        );

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    }

    // Local/Fallback Response (Rule-based)
    private async chatWithLocal(messages: ChatMessage[]): Promise<string> {
        const userMessage = messages[messages.length - 1].content.toLowerCase();
        
        // Validate scope first - reject inappropriate topics
        if (!this.isValidScope(userMessage)) {
            return 'Maaf, saya tidak bisa membantu dengan topik tersebut. Saya hanya dapat menjawab pertanyaan seputar:\n\n✓ Program Persiapan\n✓ Pelatihan\n✓ Pembiayaan\n✓ Bantuan Darurat\n✓ Prosedur Pendaftaran\n✓ Kerja di Jepang/Korea\n\nUntuk pertanyaan lain, silakan hubungi CS kami:\n📞 +62 817-4481-7180\n📧 kontak@kerjadiluar.com';
        }
        
        // Check if question is relevant to our services
        if (!this.isRelevantQuestion(userMessage)) {
            return 'Maaf, saya kurang memahami pertanyaan Anda. Saya adalah AI Assistant KerjaDiluar yang dapat membantu dengan:\n\n📚 Program Persiapan (Bahasa, Teknis, Soft Skill)\n📅 Pelatihan (Jadwal, Instruktur, Pendaftaran)\n💰 Pembiayaan (Cicilan, Beasiswa, Sponsor)\n🚨 Bantuan Darurat (24/7)\n📝 Prosedur Pendaftaran\n🌏 Informasi Kerja di Jepang/Korea\n\nBisakah Anda menjelaskan lebih spesifik apa yang ingin Anda tanyakan? Atau hubungi CS kami untuk bantuan lebih lanjut:\n📞 +62 817-4481-7180\n💬 WhatsApp: +62 817-4481-7180\n📧 kontak@kerjadiluar.com';
        }
        
        // Simulate thinking delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        return this.getFallbackResponse(userMessage);
    }

    // Rule-based fallback responses with actual data
    private getFallbackResponse(userMessage: string): string {
        const msg = userMessage.toLowerCase();

        // Greeting
        if (msg.match(/halo|hai|hello|hi|selamat|pagi|siang|sore|malam/)) {
            return 'Halo! Selamat datang di KerjaDiluar 👋\n\nSaya AI Assistant yang siap membantu Anda dengan informasi tentang:\n\n✓ Program Persiapan (6 program)\n✓ Pelatihan (8 pelatihan aktif)\n✓ Pembiayaan (3 skema)\n✓ Bantuan Darurat (24/7)\n\nAda yang bisa saya bantu hari ini?';
        }

        // Program Persiapan - General
        if (msg.match(/program persiapan|belajar|kursus|pembelajaran/) && !msg.match(/bahasa|teknis|soft\s*skill/)) {
            const freePrograms = DUMMY_PROGRAM_PERSIAPAN.filter(p => p.isFree).length;
            const paidPrograms = DUMMY_PROGRAM_PERSIAPAN.length - freePrograms;
            
            return `Program Persiapan kami dirancang untuk membekali Anda dengan keterampilan dasar sebelum bekerja di luar negeri.\n\n📚 Total: ${DUMMY_PROGRAM_PERSIAPAN.length} program\n✓ ${freePrograms} program GRATIS\n✓ ${paidPrograms} program berbayar\n\nKategori:\n• Bahasa (Jepang, Korea, Inggris)\n• Teknis (Manufaktur, Mekatronika)\n• Soft Skill (Komunikasi, Etos Kerja)\n\nLevel: Pemula, Menengah, Lanjutan\n\nApakah Anda ingin tahu lebih detail tentang kategori tertentu?`;
        }

        // Program Persiapan - Bahasa
        if (msg.match(/program.*bahasa|bahasa.*program|belajar bahasa/)) {
            const bahasaPrograms = DUMMY_PROGRAM_PERSIAPAN.filter(p => p.category === 'bahasa');
            let response = `Program Bahasa kami (${bahasaPrograms.length} program):\n\n`;
            
            bahasaPrograms.forEach((p, i) => {
                response += `${i + 1}. ${p.name}\n   • Durasi: ${p.duration}\n   • Level: ${p.level}\n   • Biaya: ${p.isFree ? 'GRATIS' : 'Berbayar'}\n\n`;
            });
            
            response += 'Ingin mendaftar program bahasa? Klik tombol "Daftar" di halaman Program Persiapan!';
            return response;
        }

        // Program Persiapan - Teknis
        if (msg.match(/program.*teknis|teknis.*program|keterampilan teknis/)) {
            const teknisPrograms = DUMMY_PROGRAM_PERSIAPAN.filter(p => p.category === 'teknis');
            let response = `Program Teknis kami (${teknisPrograms.length} program):\n\n`;
            
            teknisPrograms.forEach((p, i) => {
                response += `${i + 1}. ${p.name}\n   • Durasi: ${p.duration}\n   • Level: ${p.level}\n   • Biaya: ${p.isFree ? 'GRATIS' : 'Berbayar'}\n\n`;
            });
            
            response += 'Program teknis sangat dibutuhkan untuk bekerja di industri manufaktur Jepang dan Korea!';
            return response;
        }

        // Pelatihan - General
        if (msg.match(/pelatihan|training|kelas/) && !msg.match(/jadwal|kapan|schedule/)) {
            const freeTraining = DUMMY_PELATIHAN.filter(p => p.isFree).length;
            const paidTraining = DUMMY_PELATIHAN.length - freeTraining;
            
            return `Pelatihan kami dipandu oleh instruktur berpengalaman dengan jadwal terstruktur.\n\n📅 Total: ${DUMMY_PELATIHAN.length} pelatihan aktif\n✓ ${freeTraining} pelatihan GRATIS\n✓ ${paidTraining} pelatihan berbayar\n\nKategori:\n• Bahasa (Jepang, Korea, Inggris)\n• Teknis (Welding, CNC, Electrical)\n• Budaya (Jepang, Korea)\n\nSemua pelatihan dimulai April 2026. Apakah Anda ingin melihat jadwal lengkapnya?`;
        }

        // Pelatihan - Jadwal
        if (msg.match(/jadwal.*pelatihan|pelatihan.*jadwal|kapan.*pelatihan|schedule/)) {
            let response = `Jadwal Pelatihan April - Juni 2026:\n\n`;
            
            DUMMY_PELATIHAN.slice(0, 5).forEach((p, i) => {
                const percentage = (p.enrolled / p.capacity) * 100;
                const status = percentage >= 100 ? '🔴 PENUH' : percentage >= 90 ? '🟡 HAMPIR PENUH' : '🟢 TERSEDIA';
                
                response += `${i + 1}. ${p.name}\n   📅 ${p.schedule}\n   👥 ${p.enrolled}/${p.capacity} peserta ${status}\n   ⭐ ${p.rating}/5.0\n\n`;
            });
            
            response += 'Daftar sekarang sebelum kuota penuh!';
            return response;
        }

        // Pembiayaan - General
        if (msg.match(/biaya|pembiayaan|cicilan|beasiswa|sponsor|bayar|harga/)) {
            return `Kami menawarkan ${DUMMY_PEMBIAYAAN.length} skema pembiayaan untuk memudahkan Anda:\n\n1. 💳 Cicilan (Bunga Rendah)\n   • Range: Rp 1jt - 50jt\n   • Untuk yang punya penghasilan tetap\n   • Proses cepat & mudah\n\n2. 🎓 Beasiswa (Tanpa Bunga)\n   • Range: Rp 5jt - 100jt\n   • Untuk berprestasi & kurang mampu\n   • Butuh essay & rekomendasi\n\n3. 🏢 Sponsor Perusahaan (Full Sponsor)\n   • Range: Rp 10jt - Unlimited\n   • Full ditanggung perusahaan\n   • Butuh kontrak kerja\n\nSkema mana yang sesuai dengan kondisi Anda?`;
        }

        // Darurat
        if (msg.match(/darurat|emergency|bantuan|help|tolong|urgent/)) {
            return `🚨 BANTUAN DARURAT 24/7\n\nKami siap membantu Anda dalam situasi darurat:\n\n🚑 Darurat Medis\n   • Telepon: +81-119 (Jepang)\n   • WhatsApp: +6281744817180\n\n⚖️ Masalah Hukum\n   • Telepon: +81-3-3580-3311\n   • WhatsApp: +6281744817180\n\n🦺 Kecelakaan Kerja\n   • Telepon: +81-3-5253-1111\n   • WhatsApp: +6281744817180\n\n📄 Kehilangan Dokumen\n   • Telepon: +81-3-3441-4111\n   • WhatsApp: +6281744817180\n\n🛡️ Kekerasan/Eksploitasi\n   • Telepon: +81-110 (Polisi Jepang)\n   • WhatsApp: +6281744817180\n\nApakah Anda memerlukan bantuan darurat sekarang?`;
        }

        // Kontak
        if (msg.match(/kontak|hubungi|telepon|whatsapp|email|cs|customer service/)) {
            return `Anda bisa menghubungi kami melalui:\n\n📧 Email: kontak@kerjadiluar.com\n📞 Telepon: +62 817-4481-7180\n💬 WhatsApp: +62 817-4481-7180\n\nJam Operasional:\nSenin - Jumat: 08:00 - 17:00 WIB\nSabtu: 08:00 - 12:00 WIB\n\nUntuk bantuan darurat, kami tersedia 24/7!\n\nTim kami siap membantu Anda 😊`;
        }

        // Jepang/Korea
        if (msg.match(/jepang|japan|korea|negara/)) {
            return `KerjaDiluar fokus membantu Anda bekerja di Jepang 🇯🇵 dan Korea 🇰🇷\n\nKami menyediakan:\n✓ Pelatihan bahasa & budaya\n✓ Persiapan dokumen lengkap\n✓ Koneksi dengan 50+ perusahaan\n✓ Pendampingan hingga penempatan\n✓ Support 24/7 saat di luar negeri\n\nSektor pekerjaan:\n• Manufaktur (otomotif, elektronik)\n• Konstruksi\n• Perhotelan & F&B\n• Perawatan lansia (caregiver)\n\nNegara mana yang Anda minati?`;
        }

        // Pendaftaran
        if (msg.match(/daftar|registrasi|mendaftar|ikut|join/)) {
            return `Cara mendaftar sangat mudah:\n\n1️⃣ Pilih program/pelatihan yang sesuai\n2️⃣ Klik tombol "Daftar"\n3️⃣ Isi formulir pendaftaran:\n   • Data diri\n   • Pendidikan\n   • Preferensi jadwal\n   • Motivasi\n4️⃣ Submit formulir\n5️⃣ Tim kami akan menghubungi dalam 1-2 hari kerja\n\nSyarat umum:\n✓ Minimal 18 tahun\n✓ Pendidikan minimal SMA\n✓ Sehat jasmani & rohani\n✓ Motivasi kuat\n\nApakah Anda sudah memilih program yang diminati?`;
        }

        // Syarat
        if (msg.match(/syarat|persyaratan|requirement|kriteria/)) {
            return `Syarat umum untuk mengikuti program:\n\n✓ Minimal usia 18 tahun\n✓ Pendidikan minimal SMA/sederajat\n✓ Sehat jasmani dan rohani\n✓ Memiliki motivasi kuat\n✓ Bersedia mengikuti seluruh program\n\nSyarat tambahan tergantung program:\n\n📚 Program Persiapan:\n• Tidak ada syarat khusus\n• Bisa dimulai kapan saja\n\n📅 Pelatihan:\n• Komitmen mengikuti jadwal\n• Lulus pre-test (untuk level lanjutan)\n\n💰 Pembiayaan:\n• Cicilan: Slip gaji, KTP\n• Beasiswa: IPK 3.0, essay, rekomendasi\n• Sponsor: Kontrak kerja perusahaan\n\nApakah Anda ingin tahu syarat program tertentu?`;
        }

        // Durasi
        if (msg.match(/berapa lama|durasi|waktu|lama.*program/)) {
            return `Durasi program bervariasi:\n\n📚 Program Persiapan:\n• 1 bulan (Soft Skill)\n• 2 bulan (Bahasa Korea, Teknis Dasar)\n• 3 bulan (Bahasa Jepang, Mekatronika)\n\n📅 Pelatihan:\n• 2 minggu (Budaya)\n• 3-4 minggu (Bahasa)\n• 5-6 minggu (Teknis)\n\nTotal persiapan hingga siap bekerja:\n⏱️ 3-6 bulan (tergantung program yang diambil)\n\nSemua program bisa diselesaikan sambil bekerja karena jadwalnya fleksibel!\n\nApakah Anda punya target waktu tertentu?`;
        }

        // Gratis
        if (msg.match(/gratis|free|tanpa biaya|tidak bayar/)) {
            const freePrograms = DUMMY_PROGRAM_PERSIAPAN.filter(p => p.isFree);
            const freeTraining = DUMMY_PELATIHAN.filter(p => p.isFree);
            
            return `Program & Pelatihan GRATIS:\n\n📚 Program Persiapan (${freePrograms.length} program):\n${freePrograms.map((p, i) => `${i + 1}. ${p.name} (${p.duration})`).join('\n')}\n\n📅 Pelatihan (${freeTraining.length} pelatihan):\n${freeTraining.map((p, i) => `${i + 1}. ${p.name} (${p.duration})`).join('\n')}\n\nSemua program gratis ini berkualitas tinggi dan dipandu instruktur berpengalaman!\n\nMau langsung daftar?`;
        }

        // Thank you / Terima kasih
        if (msg.match(/terima kasih|thanks|thank you|makasih/)) {
            return 'Sama-sama! Senang bisa membantu Anda 😊\n\nJika ada pertanyaan lain tentang Program Persiapan, Pelatihan, atau Pembiayaan, jangan ragu untuk bertanya.\n\nSemoga sukses dalam perjalanan Anda untuk bekerja di luar negeri! 🌏';
        }

        // Goodbye
        if (msg.match(/bye|dadah|sampai jumpa|selamat tinggal/)) {
            return 'Sampai jumpa! Semoga hari Anda menyenangkan 👋\n\nJika butuh bantuan lagi, saya selalu di sini. Untuk bantuan darurat 24/7, hubungi:\n📞 +62 817-4481-7180\n💬 WhatsApp: +62 817-4481-7180\n\nSukses selalu! 🌟';
        }

        // Confused / Tidak mengerti
        if (msg.match(/bingung|tidak mengerti|tidak paham|kurang jelas|apa itu/)) {
            return 'Tidak masalah, saya akan coba jelaskan dengan lebih sederhana 😊\n\nKerjaDiluar membantu Anda bekerja di luar negeri (Jepang & Korea) dengan:\n\n1️⃣ Program Persiapan - Belajar bahasa & skill dasar\n2️⃣ Pelatihan - Training dengan instruktur\n3️⃣ Pembiayaan - Bantuan biaya (cicilan/beasiswa)\n\nApa yang ingin Anda ketahui lebih detail? Atau saya bisa hubungkan Anda dengan CS kami:\n📞 +62 817-4481-7180\n💬 WhatsApp: +62 817-4481-7180';
        }

        // Default response - when question is relevant but not matched
        return 'Terima kasih atas pertanyaan Anda. Saya akan mencoba membantu sebaik mungkin.\n\nSaya bisa membantu Anda dengan:\n✓ Informasi Program Persiapan\n✓ Jadwal & Pendaftaran Pelatihan\n✓ Skema Pembiayaan\n✓ Bantuan Darurat\n✓ Prosedur Pendaftaran\n\nUntuk informasi lebih detail atau pertanyaan spesifik, Anda bisa:\n📞 Hubungi CS: +62 817-4481-7180\n💬 Chat WhatsApp: +62 817-4481-7180\n📧 Email: kontak@kerjadiluar.com\n\nBisakah Anda menjelaskan lebih detail apa yang ingin Anda ketahui?';
    }
}

// Export singleton instance
export const aiService = new AIService();
