-- CreateTable
CREATE TABLE "program_persiapan" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "module_count" INTEGER NOT NULL,
    "is_free" BOOLEAN NOT NULL DEFAULT false,
    "thumbnail" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "program_persiapan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pendaftaran_program" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "program_id" TEXT NOT NULL,
    "nama_lengkap" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "nomor_telepon" TEXT NOT NULL,
    "pendidikan_terakhir" TEXT NOT NULL,
    "pengalaman_kerja" TEXT NOT NULL,
    "motivasi" TEXT NOT NULL,
    "jadwal_preferensi" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pendaftaran_program_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "pendaftaran_program_user_id_program_id_key" ON "pendaftaran_program"("user_id", "program_id");

-- AddForeignKey
ALTER TABLE "pendaftaran_program" ADD CONSTRAINT "pendaftaran_program_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pendaftaran_program" ADD CONSTRAINT "pendaftaran_program_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "program_persiapan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
