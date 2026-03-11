import { TPendampinganTempatTinggalItem } from './type';

export const DUMMY_PENDAMPINGAN_TEMPAT_TINGGAL_DATA: TPendampinganTempatTinggalItem[] = [
  {
    id: 1,
    name: 'Asrama Pekerja Toyota - Nagoya',
    type: 'asrama',
    country: 'Jepang',
    city: 'Nagoya, Aichi',
    monthly_cost: '¥20,000/bulan (subsidi perusahaan)',
    facilities: [
      'Kamar tidur bersama (2 orang)',
      'Dapur bersama',
      'Mesin cuci',
      'Wi-Fi gratis',
      'Ruang olahraga',
      'Parkir sepeda',
    ],
    description:
      'Asrama resmi yang disediakan oleh Toyota untuk pekerja asing. Berlokasi dekat pabrik dengan akses transportasi umum.',
    capacity: 200,
    available_units: 15,
  },
  {
    id: 2,
    name: 'Share House Sakura - Tokyo',
    type: 'share-house',
    country: 'Jepang',
    city: 'Tokyo, Adachi-ku',
    monthly_cost: '¥45,000/bulan',
    facilities: [
      'Kamar privat',
      'Dapur & ruang tamu bersama',
      'Wi-Fi',
      'Mesin cuci',
      'Dekat stasiun kereta',
      'Komunitas internasional',
    ],
    description:
      'Share house dengan konsep komunitas untuk pekerja asing. Cocok untuk yang ingin bersosialisasi dan belajar budaya Jepang.',
    capacity: 30,
    available_units: 5,
  },
  {
    id: 3,
    name: 'Dormitori Samsung - Suwon',
    type: 'asrama',
    country: 'Korea Selatan',
    city: 'Suwon, Gyeonggi-do',
    monthly_cost: 'Gratis (fasilitas perusahaan)',
    facilities: [
      'Kamar berdua dengan AC',
      'Kantin (3x makan)',
      'Laundry service',
      'Gym & lapangan futsal',
      'Mini market',
      'Shuttle bus ke pabrik',
    ],
    description:
      'Dormitori modern yang disediakan Samsung untuk seluruh pekerja. Termasuk makan 3 kali sehari di kantin perusahaan.',
    capacity: 500,
    available_units: 30,
  },
  {
    id: 4,
    name: 'Apartemen Hanuri - Seoul',
    type: 'apartemen',
    country: 'Korea Selatan',
    city: 'Seoul, Guro-gu',
    monthly_cost: '₩400,000/bulan',
    facilities: [
      'Studio apartment furnished',
      'AC & pemanas ruangan',
      'Wi-Fi',
      'Laundry room',
      'CCTV 24 jam',
      'Dekat stasiun metro',
    ],
    description:
      'Apartemen terjangkau khusus pekerja asing di kawasan industri Guro. Dikelola oleh agen resmi pemerintah Korea.',
    capacity: 120,
    available_units: 8,
  },
];
