export type TContactMethod = {
  id: number;
  icon: string;
  title: string;
  description: string;
  value: string;
  link: string;
  color: string;
};

export const ContactMethods: TContactMethod[] = [
  {
    id: 1,
    icon: '📧',
    title: 'Email',
    description: 'Kirim email ke tim kami',
    value: 'kerjadiluar@gmail.com',
    link: 'mailto:kerjadiluar@gmail.com',
    color: 'blue',
  },
  {
    id: 2,
    icon: '📱',
    title: 'WhatsApp',
    description: 'Chat langsung via WhatsApp',
    value: '085183004001',
    link: 'https://wa.me/6285183004001',
    color: 'green',
  },
  {
    id: 3,
    icon: '📞',
    title: 'Telepon',
    description: 'Hubungi kami via telepon',
    value: '+62 21 38890052',
    link: 'tel:+622138890052',
    color: 'red',
  },
  {
    id: 4,
    icon: '💬',
    title: 'Live Chat',
    description: 'Chat dengan customer service',
    value: 'Senin - Jumat, 09:00 - 17:00',
    link: '#',
    color: 'purple',
  },
];

export type TFAQ = {
  id: number;
  question: string;
  answer: string;
};

export const FAQData: TFAQ[] = [
  {
    id: 1,
    question: 'Berapa lama proses pendaftaran?',
    answer:
      'Proses pendaftaran biasanya memakan waktu 15-30 menit. Setelah mendaftar, tim kami akan memverifikasi data Anda dalam 1-2 hari kerja.',
  },
  {
    id: 2,
    question: 'Apakah ada biaya pendaftaran?',
    answer:
      'Untuk Paket Gratis tidak ada biaya pendaftaran. Untuk paket lainnya, biaya akan dijelaskan saat konsultasi dengan tim kami.',
  },
  {
    id: 3,
    question: 'Dokumen apa saja yang diperlukan?',
    answer:
      'Dokumen yang diperlukan: KTP, CV, ijazah terakhir, foto 4x6, dan sertifikat pendukung (jika ada).',
  },
  {
    id: 4,
    question: 'Apakah harus bisa bahasa Jepang?',
    answer:
      'Tidak harus. Kami menyediakan pelatihan bahasa Jepang dari level dasar hingga mahir sesuai kebutuhan.',
  },
  {
    id: 5,
    question: 'Berapa lama waktu pelatihan?',
    answer:
      'Durasi pelatihan bervariasi: Paket Gratis (fleksibel), Paket Mahasiswa (6-12 bulan), Paket Skilled Worker (3-6 bulan).',
  },
];
