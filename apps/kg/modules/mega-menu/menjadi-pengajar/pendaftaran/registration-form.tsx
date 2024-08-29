'use client';

import { useTeacherRegistration } from '@kampus-gratis/apps/kg/hooks/administration/hook';
import { LoadingButton } from '@kampus-gratis/components/molecules';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

interface FormData {
  full_name: string;
  email: string;
  phone_number: string;
  address: string;
  organization: string;
  linkedin_url: string;
}

const RegistrationForm = () => {
  const { mutate, isLoading } = useTeacherRegistration();
  const [formData, setFormData] = useState<FormData>({
    full_name: '',
    email: '',
    phone_number: '',
    address: '',
    organization: '',
    linkedin_url: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      mutate(formData, {
        onSuccess: () => {
          setFormData({
            full_name: '',
            email: '',
            phone_number: '',
            address: '',
            organization: '',
            linkedin_url: '',
          });
          toast.success('Registrasi berhasil, tunggu konfirmasi dari kami');
        },
        onError: (err) => {
          toast.error(err.response?.data.message || 'Registrasi gagal');
        },
      });
    } catch (err) {
      toast.error('Registrasi gagal');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4" id="registration">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Daftar Menjadi Pengajar</h1>
        <p className="text-gray-600">
          Tebarkan ilmu, dapatkan pahala jariyah, dan Jadilah Inspirator
          perubahan!
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="full_name"
                className="block font-medium text-gray-700"
              >
                Nama
              </label>
              <input
                type="text"
                id="full_name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
                placeholder="Masukkan nama lengkap"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
            <div>
              <label
                htmlFor="address"
                className="block font-medium text-gray-700"
              >
                Alamat
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="Masukkan alamat"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
            <div>
              <label
                htmlFor="organization"
                className="block font-medium text-gray-700"
              >
                Perusahaan / Organisasi
              </label>
              <input
                type="text"
                id="organization"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                required
                placeholder="Masukkan nama perusahaan / organisasi"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="phone_number"
                className="block font-medium text-gray-700"
              >
                Telepon
              </label>
              <input
                type="tel"
                id="phone_number"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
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
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Masukkan alamat email"
                className="p-2 mt-1 block w-full rounded-md border-gray-300 shadow-sm border focus:ring-0 focus:outline-gray-600"
              />
            </div>
            <div>
              <label
                htmlFor="linkedin_url"
                className="block font-medium text-gray-700"
              >
                LinkedIn
              </label>
              <input
                type="url"
                id="linkedin_url"
                name="linkedin_url"
                value={formData.linkedin_url}
                onChange={handleChange}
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
            className="w-full md:w-[150px] px-6 py-2 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? <LoadingButton /> : 'Daftar'}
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
