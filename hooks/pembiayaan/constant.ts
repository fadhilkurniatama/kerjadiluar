export interface PembiayaanScheme {
    id: string;
    name: string;
    description: string;
    requirements: string[];
    minAmount: string;
    maxAmount: string;
    badgeType: 'tanpa-bunga' | 'bunga-rendah' | 'full-sponsor';
    badgeLabel: string;
    icon: string;
}

export const DUMMY_PEMBIAYAAN: PembiayaanScheme[] = [
    {
        id: 'cicilan',
        name: 'Cicilan',
        description: 'Program cicilan fleksibel untuk memudahkan pembayaran biaya program tanpa memberatkan keuangan Anda.',
        requirements: [
            'Minimal usia 18 tahun',
            'Memiliki KTP yang masih berlaku',
            'Slip gaji atau bukti penghasilan',
            'Tidak memiliki tunggakan kredit',
        ],
        minAmount: 'Rp 1.000.000',
        maxAmount: 'Rp 50.000.000',
        badgeType: 'bunga-rendah',
        badgeLabel: 'Bunga Rendah',
        icon: 'credit-card',
    },
    {
        id: 'beasiswa',
        name: 'Beasiswa',
        description: 'Dapatkan bantuan biaya pendidikan hingga 100% untuk peserta berprestasi dan kurang mampu.',
        requirements: [
            'IPK minimal 3.0 atau prestasi setara',
            'Surat keterangan tidak mampu (jika ada)',
            'Essay motivasi',
            'Surat rekomendasi',
        ],
        minAmount: 'Rp 5.000.000',
        maxAmount: 'Rp 100.000.000',
        badgeType: 'tanpa-bunga',
        badgeLabel: 'Tanpa Bunga',
        icon: 'graduation-cap',
    },
    {
        id: 'sponsor-perusahaan',
        name: 'Sponsor Perusahaan',
        description: 'Program pembiayaan penuh dari perusahaan mitra untuk karyawan atau calon karyawan potensial.',
        requirements: [
            'Rekomendasi dari perusahaan sponsor',
            'Kontrak kerja atau MoU dengan perusahaan',
            'Komitmen bekerja setelah program selesai',
            'Lulus seleksi perusahaan',
        ],
        minAmount: 'Rp 10.000.000',
        maxAmount: 'Unlimited',
        badgeType: 'full-sponsor',
        badgeLabel: 'Full Sponsor',
        icon: 'building',
    },
];
