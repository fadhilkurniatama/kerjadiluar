const RegistrationForm = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4" id="registration">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Daftar Menjadi Pengajar</h1>
        <p className="text-gray-600">
          Tebarkan ilmu, dapatkan pahala jariyah, dan Jadilah Inspirator
          perubahan!
        </p>
      </div>
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="nama" className="block font-medium text-gray-700">
                Nama
              </label>
              <input
                type="text"
                id="nama"
                name="nama"
                required
                placeholder="Masukkan nama lengkap"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
            <div>
              <label
                htmlFor="alamat"
                className="block font-medium text-gray-700"
              >
                Alamat
              </label>
              <input
                type="text"
                id="alamat"
                name="alamat"
                required
                placeholder="Masukkan alamat"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
            <div>
              <label
                htmlFor="perusahaan"
                className="block font-medium text-gray-700"
              >
                Perusahaan / Organisasi
              </label>
              <input
                type="text"
                id="perusahaan"
                name="perusahaan"
                required
                placeholder="Masukkan nama perusahaan / organisasi"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="telepon"
                className="block font-medium text-gray-700"
              >
                Telepon
              </label>
              <input
                type="tel"
                id="telepon"
                name="telepon"
                required
                placeholder="Masukkan nomor telepon"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="Masukkan alamat email"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
            <div>
              <label
                htmlFor="linkedin"
                className="block font-medium text-gray-700"
              >
                LinkedIn
              </label>
              <input
                type="url"
                id="linkedin"
                name="linkedin"
                required
                placeholder="Masukkan link LinkedIn"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
          </div>
        </div>
        <div>
          <button
            type="submit"
            className="w-full md:w-auto px-6 py-2 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Daftar
          </button>
        </div>
      </form>
      <p className="mt-6 text-sm text-gray-600 italic">
        Untuk informasi lebih lanjut, silahkan hubungi kami di Whatsapp
      </p>
    </div>
  );
};

export default RegistrationForm;
