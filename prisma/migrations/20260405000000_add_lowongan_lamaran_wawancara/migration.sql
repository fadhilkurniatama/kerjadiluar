-- CreateTable
CREATE TABLE "lowongan" (
    "id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "perusahaan" TEXT NOT NULL,
    "negara" TEXT NOT NULL,
    "kota" TEXT NOT NULL,
    "gaji_min" INTEGER NOT NULL,
    "gaji_max" INTEGER NOT NULL,
    "mata_uang" TEXT NOT NULL DEFAULT 'JPY',
    "tipe_kontrak" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'open',
    "logo_perusahaan" TEXT,
    "deskripsi" TEXT NOT NULL,
    "deskripsi_lengkap" TEXT,
    "tanggung_jawab" TEXT[],
    "kualifikasi" TEXT[],
    "benefit" TEXT[],
    "deadline" TIMESTAMP(3) NOT NULL,
    "kategori" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "lowongan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lamaran" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "lowongan_id" TEXT NOT NULL,
    "nama_lengkap" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "nomor_telepon" TEXT NOT NULL,
    "cv_file_name" TEXT NOT NULL,
    "portfolio_link" TEXT,
    "surat_lamaran_file_name" TEXT,
    "surat_lamaran_link" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "catatan_admin" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "lamaran_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wawancara" (
    "id" TEXT NOT NULL,
    "lamaran_id" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "waktu" TEXT NOT NULL,
    "link_zoom" TEXT NOT NULL,
    "status_user" TEXT NOT NULL DEFAULT 'waiting',
    "catatan_admin" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "wawancara_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "wawancara_lamaran_id_key" ON "wawancara"("lamaran_id");

-- AddForeignKey
ALTER TABLE "lamaran" ADD CONSTRAINT "lamaran_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lamaran" ADD CONSTRAINT "lamaran_lowongan_id_fkey" FOREIGN KEY ("lowongan_id") REFERENCES "lowongan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wawancara" ADD CONSTRAINT "wawancara_lamaran_id_fkey" FOREIGN KEY ("lamaran_id") REFERENCES "lamaran"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
