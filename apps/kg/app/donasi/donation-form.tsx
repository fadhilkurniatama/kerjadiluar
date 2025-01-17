'use client';

import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Button } from './components/Button';
import { Card, CardContent, CardHeader } from './components/Card';
import { Input } from './components/Input';
import { Label } from './components/Label';

export const DonationForm = () => {
  interface DonationFormData {
    full_name: string;
    email: string;
    phone_number: string;
    amount: string;
    proof_image: File | null;
  }

  const [formData, setFormData] = useState<DonationFormData>({
    full_name: '',
    email: '',
    phone_number: '',
    amount: '',
    proof_image: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e: any) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const formDataToSend = new FormData();
      (Object.keys(formData) as (keyof DonationFormData)[]).forEach((key) => {
        const value = formData[key];
        if (value !== null) {
          formDataToSend.append(key, value);
        }
      });
      const BASE_URL = 'https://api.kampusgratis.id';

      const response = await fetch(`${BASE_URL}/api/v1/donations/submit`, {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error('Gagal mengirim donasi. Silakan coba lagi.');
      }

      const result = await response.json();
      setSuccess('Terima kasih! Donasi Anda telah berhasil dikirim.');
      setFormData({
        full_name: '',
        email: '',
        phone_number: '',
        amount: '',
        proof_image: null,
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mt-12" gradient>
      <CardHeader className="border-b border-blue-100/20">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-base to-blue-base bg-clip-text text-transparent">
          Konfirmasi Donasi
        </h3>
        <p className="text-sm text-gray-600 mt-2">
          Bantu kami untuk memverifikasi bantuan dari anda!
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="p-4 bg-green-50 text-green-600 rounded-lg text-sm">
              {success}
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="full_name">Nama Lengkap</Label>
              <Input
                id="full_name"
                name="full_name"
                placeholder="Masukkan nama lengkap"
                value={formData.full_name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Masukkan email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone_number">Nomor Telepon</Label>
              <Input
                id="phone_number"
                name="phone_number"
                placeholder="Contoh: +6282282838447"
                value={formData.phone_number}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Jumlah Donasi</Label>
              <Input
                id="amount"
                name="amount"
                type="number"
                min="10000"
                placeholder="Minimal Rp10.000"
                value={formData.amount}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="proof_image">Bukti Transfer</Label>
            <Input
              id="proof_image"
              name="proof_image"
              type="file"
              accept="image/*"
              onChange={handleInputChange}
              required
              className="!h-14 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 
                  file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 
                  hover:file:bg-blue-100"
            />
            <p className="text-xs text-gray-500 mt-1">
              Format yang didukung: JPG, PNG, JPEG (Max: 2MB)
            </p>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary-base to-blue-700 
                text-white hover:from-blue-700 hover:to-blue-base py-4 text-lg"
          >
            {loading ? 'Memproses...' : 'Kirim Donasi'}
            {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
