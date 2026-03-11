export type TWawancara = {
  id: string;
  namaPerusahaan: string;
  logo: string;
  posisi: string;
  tanggalWawancara: string;
  waktu: string;
  tipe: 'online' | 'offline';
  lokasi: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  catatan: string;
  interviewer?: string;
  linkMeeting?: string;
};

export const WAWANCARA_DATA: TWawancara[] = [
  {
    id: '1',
    namaPerusahaan: 'Toyota Motor Corporation',
    logo: '🚗',
    posisi: 'Production Engineer',
    tanggalWawancara: '2025-03-15',
    waktu: '10:00 - 11:00 WIB',
    tipe: 'online',
    lokasi: 'Zoom Meeting',
    status: 'scheduled',
    catatan:
      'Siapkan portfolio dan sertifikat teknik. Wawancara akan dilakukan dalam bahasa Inggris dan Jepang.',
    interviewer: 'Mr. Tanaka Hiroshi',
    linkMeeting: 'https://zoom.us/j/123456789',
  },
  {
    id: '2',
    namaPerusahaan: 'Samsung Electronics',
    logo: '📱',
    posisi: 'Software Developer',
    tanggalWawancara: '2025-03-18',
    waktu: '14:00 - 15:30 WIB',
    tipe: 'offline',
    lokasi: 'Samsung Office, Jakarta - Ruang Meeting Lt. 5',
    status: 'scheduled',
    catatan: 'Bawa laptop untuk technical test. Dress code: Business Casual.',
    interviewer: 'Ms. Kim Ji-won',
  },
  {
    id: '3',
    namaPerusahaan: 'Siemens AG',
    logo: '⚡',
    posisi: 'Electrical Engineer',
    tanggalWawancara: '2025-03-12',
    waktu: '09:00 - 10:30 WIB',
    tipe: 'online',
    lokasi: 'Microsoft Teams',
    status: 'completed',
    catatan:
      'Wawancara telah selesai. Menunggu hasil dari HR dalam 1-2 minggu.',
    interviewer: 'Dr. Hans Mueller',
    linkMeeting: 'https://teams.microsoft.com/l/meetup-join/...',
  },
  {
    id: '4',
    namaPerusahaan: 'Unilever',
    logo: '🧴',
    posisi: 'Marketing Manager',
    tanggalWawancara: '2025-03-20',
    waktu: '13:00 - 14:00 WIB',
    tipe: 'offline',
    lokasi: 'Unilever Indonesia HQ, BSD City - Meeting Room A',
    status: 'scheduled',
    catatan:
      'Presentasi marketing strategy untuk produk baru (15 menit). Bawa proposal dalam bentuk PDF.',
    interviewer: 'Mrs. Sarah Johnson',
  },
  {
    id: '5',
    namaPerusahaan: 'Volkswagen Group',
    logo: '🚙',
    posisi: 'Quality Control Specialist',
    tanggalWawancara: '2025-03-08',
    waktu: '15:00 - 16:00 WIB',
    tipe: 'online',
    lokasi: 'Google Meet',
    status: 'cancelled',
    catatan:
      'Wawancara dibatalkan oleh perusahaan. Akan dijadwalkan ulang minggu depan.',
    interviewer: 'Mr. Schmidt',
  },
  {
    id: '6',
    namaPerusahaan: 'Nestlé',
    logo: '☕',
    posisi: 'Food Technologist',
    tanggalWawancara: '2025-03-22',
    waktu: '10:30 - 12:00 WIB',
    tipe: 'offline',
    lokasi: 'Nestlé Factory, Karawang - Lab Quality Control',
    status: 'scheduled',
    catatan:
      'Tour pabrik setelah wawancara. Gunakan sepatu safety (disediakan). Bawa CV dan sertifikat HACCP.',
    interviewer: 'Dr. Maria Santos',
  },
  {
    id: '7',
    namaPerusahaan: 'LG Electronics',
    logo: '📺',
    posisi: 'Product Designer',
    tanggalWawancara: '2025-03-10',
    waktu: '11:00 - 12:30 WIB',
    tipe: 'online',
    lokasi: 'Zoom Meeting',
    status: 'completed',
    catatan:
      'Wawancara berjalan lancar. Portfolio design mendapat apresiasi positif dari tim.',
    interviewer: 'Mr. Lee Sung-min',
    linkMeeting: 'https://zoom.us/j/987654321',
  },
  {
    id: '8',
    namaPerusahaan: 'BMW Group',
    logo: '🏎️',
    posisi: 'Automotive Engineer',
    tanggalWawancara: '2025-03-25',
    waktu: '09:30 - 11:00 WIB',
    tipe: 'offline',
    lokasi: 'BMW Office, Munich - Engineering Department',
    status: 'scheduled',
    catatan:
      'Wawancara final dengan Head of Engineering. Siapkan presentasi tentang inovasi teknologi otomotif.',
    interviewer: 'Eng. Wolfgang Bauer',
  },
];
