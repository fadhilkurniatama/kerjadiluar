import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
    question: string;
    answer: string;
}

const FAQ_DATA: FAQItem[] = [
    {
        question: 'Apa saja skema pembiayaan yang tersedia?',
        answer: 'Kami menyediakan 3 skema pembiayaan: Cicilan dengan bunga rendah, Beasiswa untuk peserta berprestasi, dan Sponsor Perusahaan untuk karyawan atau calon karyawan perusahaan mitra.',
    },
    {
        question: 'Berapa lama proses persetujuan pembiayaan?',
        answer: 'Proses verifikasi dan persetujuan pembiayaan memakan waktu maksimal 3 hari kerja setelah semua dokumen lengkap diterima. Anda akan mendapatkan notifikasi via email dan WhatsApp.',
    },
    {
        question: 'Apakah ada biaya administrasi untuk pengajuan?',
        answer: 'Tidak ada biaya administrasi untuk pengajuan pembiayaan. Semua proses pengajuan 100% gratis. Biaya hanya berlaku jika Anda memilih skema cicilan dengan bunga.',
    },
    {
        question: 'Bagaimana cara mengajukan beasiswa?',
        answer: 'Untuk mengajukan beasiswa, klik tombol "Ajukan Sekarang" pada card Beasiswa, lalu lengkapi formulir dengan melampirkan dokumen pendukung seperti transkrip nilai, essay motivasi, dan surat rekomendasi.',
    },
    {
        question: 'Apakah bisa mengajukan lebih dari satu skema pembiayaan?',
        answer: 'Ya, Anda bisa mengajukan lebih dari satu skema pembiayaan. Namun, hanya satu skema yang akan disetujui berdasarkan kelayakan dan ketersediaan kuota.',
    },
    {
        question: 'Apa yang terjadi jika pengajuan ditolak?',
        answer: 'Jika pengajuan ditolak, Anda akan menerima email dengan alasan penolakan dan saran untuk perbaikan. Anda dapat mengajukan kembali setelah memenuhi persyaratan yang kurang.',
    },
];

export const FAQAccordion: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="space-y-4">
            {FAQ_DATA.map((faq, index) => (
                <div
                    key={index}
                    className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-red-300 transition-colors"
                >
                    <button
                        onClick={() => toggleAccordion(index)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                    >
                        <span className="font-bold text-gray-900 pr-4">{faq.question}</span>
                        <ChevronDown
                            className={`w-5 h-5 text-red-600 flex-shrink-0 transition-transform duration-300 ${
                                openIndex === index ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                    <div
                        className={`overflow-hidden transition-all duration-300 ${
                            openIndex === index ? 'max-h-96' : 'max-h-0'
                        }`}
                    >
                        <div className="px-6 pb-5 pt-2 text-gray-700 leading-relaxed border-t border-gray-100">
                            {faq.answer}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
