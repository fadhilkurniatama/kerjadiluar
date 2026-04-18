import { TGrupKomunitas, TPost } from './type.d';

export const MOCK_GRUP: TGrupKomunitas[] = [
  { id: 'g-1', nama: 'Komunitas Jepang', negara: 'jp', deskripsi: 'Diskusi seputar kehidupan dan kerja di Jepang.', jumlahAnggota: 1240, joined: true },
  { id: 'g-2', nama: 'Komunitas Korea', negara: 'kr', deskripsi: 'Berbagi pengalaman kerja di Korea Selatan.', jumlahAnggota: 870, joined: false },
  { id: 'g-3', nama: 'Alumni Kerjadiluar', negara: 'all', deskripsi: 'Jaringan alumni yang sudah selesai program.', jumlahAnggota: 2100, joined: false },
];

export const MOCK_POSTS: TPost[] = [
  {
    id: 'p-1', grupId: 'g-1', authorName: 'Ahmad Rizki', content: 'Tips menghadapi wawancara kerja di perusahaan Jepang: selalu tepat waktu dan tunjukkan komitmen jangka panjang! 🇯🇵', likes: 24, liked: false,
    comments: [{ id: 'c-1', authorName: 'Dewi R', content: 'Terima kasih infonya!', createdAt: '2026-03-20T08:00:00Z' }],
    createdAt: '2026-03-19T14:00:00Z',
  },
  {
    id: 'p-2', grupId: 'g-1', authorName: 'Siti Nurhaliza', content: 'Baru tiba di Tokyo! Cuaca masih dingin tapi semangat kerja sangat tinggi. Siap memulai petualangan baru! ✨', likes: 52, liked: true,
    comments: [],
    createdAt: '2026-03-18T10:30:00Z',
  },
  {
    id: 'p-3', grupId: 'g-1', authorName: 'Budi Santoso', content: 'Ada yang bisa rekomendasikan aplikasi transportasi di Osaka? Masih bingung sistem kereta di sini 😅', likes: 8, liked: false,
    comments: [
      { id: 'c-2', authorName: 'Fatimah Z', content: 'Pakai NAVITIME atau Google Maps, akurat banget!', createdAt: '2026-03-17T12:00:00Z' },
    ],
    createdAt: '2026-03-17T11:00:00Z',
  },
];
