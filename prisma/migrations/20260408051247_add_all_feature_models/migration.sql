-- CreateTable
CREATE TABLE "pelatihan" (
    "id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "instruktur" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "negara" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "durasi" TEXT NOT NULL,
    "kapasitas" INTEGER NOT NULL,
    "is_free" BOOLEAN NOT NULL DEFAULT false,
    "harga" INTEGER,
    "thumbnail" TEXT,
    "status" TEXT NOT NULL DEFAULT 'open',
    "jadwal" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pelatihan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pendaftaran_pelatihan" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "pelatihan_id" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pendaftaran_pelatihan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "modul_pembekalan" (
    "id" TEXT NOT NULL,
    "urutan" INTEGER NOT NULL,
    "judul" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "durasi" TEXT NOT NULL,
    "is_required" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "modul_pembekalan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "progress_pembekalan" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "modul_id" TEXT NOT NULL,
    "selesai" BOOLEAN NOT NULL DEFAULT false,
    "selesai_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "progress_pembekalan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tes_sertifikasi" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "tipe" TEXT NOT NULL,
    "negara" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "durasi" TEXT NOT NULL,
    "nilai_lulus" INTEGER NOT NULL,
    "biaya" INTEGER,
    "is_required" BOOLEAN NOT NULL DEFAULT false,
    "next_schedule" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tes_sertifikasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "hasil_tes" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "tes_sertifikasi_id" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "nilai" INTEGER NOT NULL,
    "lulus" BOOLEAN NOT NULL,
    "sertifikat_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "hasil_tes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rekrutmen_kerjasama" (
    "id" TEXT NOT NULL,
    "nama_program" TEXT NOT NULL,
    "perusahaan" TEXT NOT NULL,
    "negara" TEXT NOT NULL,
    "sektor" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "kuota" INTEGER NOT NULL,
    "deadline" TIMESTAMP(3),
    "benefit" TEXT[],
    "syarat" TEXT[],
    "status" TEXT NOT NULL DEFAULT 'open',
    "logo_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "rekrutmen_kerjasama_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "komunitas" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "negara" TEXT NOT NULL,
    "kota" TEXT,
    "tipe" TEXT NOT NULL,
    "jumlah_anggota" INTEGER NOT NULL DEFAULT 0,
    "is_private" BOOLEAN NOT NULL DEFAULT false,
    "thumbnail" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "komunitas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anggota_komunitas" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "komunitas_id" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'member',
    "joined_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "anggota_komunitas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bantuan_darurat" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "jenis" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "negara" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "catatan_admin" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "bantuan_darurat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tipe_visa" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "negara" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "estimasi_proses" TEXT NOT NULL,
    "biaya" INTEGER,
    "persyaratan" TEXT[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tipe_visa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pengajuan_visa" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "tipe_visa_id" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "step_saat_ini" INTEGER NOT NULL DEFAULT 1,
    "catatan_admin" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pengajuan_visa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "akomodasi" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "tipe" TEXT NOT NULL,
    "negara" TEXT NOT NULL,
    "kota" TEXT NOT NULL,
    "biaya_per_bulan" INTEGER,
    "mata_uang" TEXT NOT NULL DEFAULT 'JPY',
    "is_free" BOOLEAN NOT NULL DEFAULT false,
    "fasilitas" TEXT[],
    "kapasitas" INTEGER NOT NULL,
    "unit_tersedia" INTEGER NOT NULL,
    "thumbnail" TEXT,
    "deskripsi" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "akomodasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "booking_akomodasi" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "akomodasi_id" TEXT NOT NULL,
    "tanggal_masuk" TIMESTAMP(3) NOT NULL,
    "durasi" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "booking_akomodasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tiket_perjalanan" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "rute" TEXT NOT NULL,
    "maskapai" TEXT NOT NULL,
    "tanggal_berangkat" TIMESTAMP(3) NOT NULL,
    "nomor_tiket" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'confirmed',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tiket_perjalanan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "paket_asuransi" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "coverage" TEXT[],
    "harga" INTEGER NOT NULL,
    "mata_uang" TEXT NOT NULL DEFAULT 'IDR',
    "durasi_tahun" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "paket_asuransi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asuransi_user" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "paket_asuransi_id" TEXT NOT NULL,
    "berlaku_sampai" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "asuransi_user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "kontrak" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "tipe" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "perusahaan" TEXT,
    "posisi" TEXT,
    "durasi" TEXT NOT NULL,
    "tanggal_mulai" TIMESTAMP(3) NOT NULL,
    "tanggal_selesai" TIMESTAMP(3) NOT NULL,
    "gaji_per_bulan" INTEGER,
    "mata_uang" TEXT DEFAULT 'JPY',
    "benefit" TEXT[],
    "terms" TEXT[],
    "status" TEXT NOT NULL DEFAULT 'draft',
    "dokumen_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "kontrak_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "skema_pembiayaan" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "tipe" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "syarat" TEXT[],
    "bunga" DOUBLE PRECISION,
    "tenor_bulan" INTEGER,
    "max_pinjaman" INTEGER,
    "status" TEXT NOT NULL DEFAULT 'active',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "skema_pembiayaan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pengajuan_pembiayaan" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "skema_id" TEXT NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "tujuan_penggunaan" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "catatan_admin" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pengajuan_pembiayaan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "paket" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "harga" INTEGER NOT NULL,
    "mata_uang" TEXT NOT NULL DEFAULT 'IDR',
    "fitur" TEXT[],
    "is_popular" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'active',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "paket_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_paket" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "paket_id" TEXT NOT NULL,
    "berlaku_sampai" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'active',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_paket_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifikasi" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "pesan" TEXT NOT NULL,
    "tipe" TEXT NOT NULL,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "link" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifikasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pipeline_history" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "step" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "completed_at" TIMESTAMP(3),
    "catatan" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pipeline_history_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "pendaftaran_pelatihan_user_id_pelatihan_id_key" ON "pendaftaran_pelatihan"("user_id", "pelatihan_id");

-- CreateIndex
CREATE UNIQUE INDEX "progress_pembekalan_user_id_modul_id_key" ON "progress_pembekalan"("user_id", "modul_id");

-- CreateIndex
CREATE UNIQUE INDEX "anggota_komunitas_user_id_komunitas_id_key" ON "anggota_komunitas"("user_id", "komunitas_id");

-- CreateIndex
CREATE UNIQUE INDEX "pipeline_history_user_id_step_key" ON "pipeline_history"("user_id", "step");

-- AddForeignKey
ALTER TABLE "pendaftaran_pelatihan" ADD CONSTRAINT "pendaftaran_pelatihan_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pendaftaran_pelatihan" ADD CONSTRAINT "pendaftaran_pelatihan_pelatihan_id_fkey" FOREIGN KEY ("pelatihan_id") REFERENCES "pelatihan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "progress_pembekalan" ADD CONSTRAINT "progress_pembekalan_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "progress_pembekalan" ADD CONSTRAINT "progress_pembekalan_modul_id_fkey" FOREIGN KEY ("modul_id") REFERENCES "modul_pembekalan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hasil_tes" ADD CONSTRAINT "hasil_tes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hasil_tes" ADD CONSTRAINT "hasil_tes_tes_sertifikasi_id_fkey" FOREIGN KEY ("tes_sertifikasi_id") REFERENCES "tes_sertifikasi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "anggota_komunitas" ADD CONSTRAINT "anggota_komunitas_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "anggota_komunitas" ADD CONSTRAINT "anggota_komunitas_komunitas_id_fkey" FOREIGN KEY ("komunitas_id") REFERENCES "komunitas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bantuan_darurat" ADD CONSTRAINT "bantuan_darurat_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pengajuan_visa" ADD CONSTRAINT "pengajuan_visa_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pengajuan_visa" ADD CONSTRAINT "pengajuan_visa_tipe_visa_id_fkey" FOREIGN KEY ("tipe_visa_id") REFERENCES "tipe_visa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "booking_akomodasi" ADD CONSTRAINT "booking_akomodasi_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "booking_akomodasi" ADD CONSTRAINT "booking_akomodasi_akomodasi_id_fkey" FOREIGN KEY ("akomodasi_id") REFERENCES "akomodasi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tiket_perjalanan" ADD CONSTRAINT "tiket_perjalanan_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asuransi_user" ADD CONSTRAINT "asuransi_user_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asuransi_user" ADD CONSTRAINT "asuransi_user_paket_asuransi_id_fkey" FOREIGN KEY ("paket_asuransi_id") REFERENCES "paket_asuransi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "kontrak" ADD CONSTRAINT "kontrak_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pengajuan_pembiayaan" ADD CONSTRAINT "pengajuan_pembiayaan_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pengajuan_pembiayaan" ADD CONSTRAINT "pengajuan_pembiayaan_skema_id_fkey" FOREIGN KEY ("skema_id") REFERENCES "skema_pembiayaan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_paket" ADD CONSTRAINT "user_paket_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_paket" ADD CONSTRAINT "user_paket_paket_id_fkey" FOREIGN KEY ("paket_id") REFERENCES "paket"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifikasi" ADD CONSTRAINT "notifikasi_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pipeline_history" ADD CONSTRAINT "pipeline_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
