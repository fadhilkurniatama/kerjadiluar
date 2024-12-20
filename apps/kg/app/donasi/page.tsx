import { ArrowRight, CheckCircle, Clock, Users } from 'lucide-react';
import { Inter } from 'next/font/google';
import { ReactNode } from 'react';
import { BaseLayout } from '../../components';

const inter = Inter({
  subsets: ['latin', 'cyrillic-ext', 'greek'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

// components/Button.jsx
const Button = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className: string;
}) => {
  return (
    <button
      className={`inline-flex items-center justify-center px-4 py-2 font-medium rounded-lg
        transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 
        disabled:opacity-50 disabled:pointer-events-none transform ${className}`}
    >
      {children}
    </button>
  );
};

// components/Card.jsx
const Card = ({
  children,
  className = '',
  gradient = false,
}: {
  children: ReactNode;
  className?: string;
  gradient?: boolean;
}) => {
  const gradientClass = gradient
    ? 'bg-gradient-to-br from-purple-50 to-blue-50'
    : 'bg-white';
  return (
    <div
      className={`${gradientClass} rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 ${className}`}
    >
      {children}
    </div>
  );
};

const CardHeader = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={`p-6 ${className}`}>{children}</div>;
};

const CardContent = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={`p-6 pt-0 ${className}`}>{children}</div>;
};

// components/Input.jsx
const Input = ({ className = '', ...props }: any) => {
  return (
    <input
      className={`flex h-11 w-full rounded-lg border-2 border-gray-200 
        bg-white px-4 py-2 text-sm placeholder:text-gray-400 
        focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 
        disabled:cursor-not-allowed disabled:opacity-50 
        transition-all duration-200 ${className}`}
      {...props}
    />
  );
};

// components/Label.jsx
const Label = ({ children, htmlFor, className = '' }: any) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`text-sm font-semibold leading-none peer-disabled:cursor-not-allowed 
        peer-disabled:opacity-70 text-gray-700 ${className}`}
    >
      {children}
    </label>
  );
};

// components/Statistics.jsx
const Statistics = ({ value, label, className = '' }: any) => {
  return (
    <div
      className={`text-center transform hover:scale-105 transition-transform duration-200 ${className}`}
    >
      <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-white">
        {value}
      </div>
      <div className="text-sm text-blue-100 font-medium">{label}</div>
    </div>
  );
};

// components/ImpactItem.jsx
const ImpactItem = ({ icon: Icon, title, description }: any) => {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200">
      <Icon className="mt-1 h-6 w-6 text-emerald-500 flex-shrink-0" />
      <div>
        <p className="font-semibold text-gray-800">{title}</p>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export const metadata = {
  title: 'Kampus Gratis - Donasi',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

// DonationPage.jsx
export default function DonationPage() {
  const impactItems = [
    {
      title: 'Akses Pendidikan',
      description: 'Memberikan akses pendidikan kepada mereka yang membutuhkan',
      icon: CheckCircle,
    },
    {
      title: 'Kurikulum Berkualitas',
      description: 'Mendukung pengembangan kurikulum berkualitas',
      icon: CheckCircle,
    },
    {
      title: 'Inovasi Pembelajaran',
      description: 'Memfasilitasi kegiatan belajar yang inovatif dan inklusif',
      icon: CheckCircle,
    },
  ];

  return (
    <BaseLayout>
      <div
        className={`min-h-screen bg-gradient-to-b from-gray-50 to-blue-50 ${inter.className}`}
      >
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-700 text-white">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                Dukung Kami Membuka Akses Pendidikan
              </h1>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                Bersama menciptakan dampak nyata untuk pendidikan Indonesia yang
                lebih baik
              </p>
              <div className="flex justify-center items-center gap-12">
                <Statistics value={719} label="Mahasiswa" />
                <div className="text-4xl font-light text-blue-200">|</div>
                <Statistics value={33} label="Provinsi" />
              </div>
              <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg shadow-lg">
                Dukung Sekarang
              </Button>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16 max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Impact Card */}
            <Card gradient>
              <CardHeader className="border-b border-blue-100/20">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Program Kami
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Apa yang kami lakukan dengan donasi Anda
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                {impactItems.map((item, index) => (
                  <ImpactItem key={index} {...item} />
                ))}
              </CardContent>
            </Card>

            {/* Statistics Card */}
            <Card gradient>
              <CardHeader className="border-b border-blue-100/20">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Pencapaian Kami
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Data per September 2024
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-start gap-4">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                      72.5%
                    </h2>
                    <p className="text-sm text-gray-600">
                      berasal dari keluarga dengan penghasilan rentan dan
                      miskin, dengan rentang umur mulai 18 tahun hingga
                      mendekati 60 tahun
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3 p-4 rounded-lg bg-blue-50/50">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800 whitespace-nowrap">
                        Mahasiswa Aktif
                      </span>
                    </div>
                    <p className="text-3xl font-bold text-blue-900">719</p>
                    <p className="text-xs text-blue-600">Dari 33 provinsi</p>
                  </div>
                  <div className="space-y-3 p-4 rounded-lg bg-purple-50/50">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-purple-600" />
                      <span className="text-sm font-medium text-purple-800">
                        Rentang Usia
                      </span>
                    </div>
                    <p className="text-3xl font-bold text-purple-900">
                      18 - 60
                    </p>
                    <p className="text-xs text-purple-600">tahun</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bank Transfer Card */}
            <Card gradient>
              <CardHeader className="border-b border-blue-100/20">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Informasi Transfer
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Bank Syariah Indonesia
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-6 shadow-inner">
                  <p className="text-sm font-medium text-gray-700">
                    Nomor Rekening
                  </p>
                  <p className="text-2xl font-mono font-bold text-blue-800">
                    5511515159
                  </p>
                  <p className="mt-2 text-sm text-gray-600">
                    a.n. Yayasan Menara Indonesia Mulia
                  </p>
                </div>
                <p className="text-sm text-gray-600">
                  Setelah melakukan transfer, mohon konfirmasi melalui form di
                  bawah
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Donation Form */}
          <Card className="mt-12" gradient>
            <CardHeader className="border-b border-blue-100/20">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Konfirmasi Donasi
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                Bantu kami untuk memverifikasi bantuan dari anda!
              </p>
            </CardHeader>
            <CardContent>
              <form className="space-y-8">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="orderId">Order ID</Label>
                    <Input
                      id="orderId"
                      placeholder="9624457893264785366926"
                      disabled
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountName">Nama Pemilik Rekening</Label>
                    <Input
                      id="accountName"
                      placeholder="Masukkan nama pemilik rekening"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transferDate">Tanggal Transfer</Label>
                    <Input
                      id="transferDate"
                      type="date"
                      placeholder="DD/MM/YYYY"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Jumlah Transfer</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Masukkan jumlah transfer"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="receipt">Bukti Transfer</Label>
                  <Input
                    id="receipt"
                    type="file"
                    accept="image/*"
                    className="!h-14 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                </div>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 py-4 text-lg">
                  Kirim Konfirmasi
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </BaseLayout>
  );
}
