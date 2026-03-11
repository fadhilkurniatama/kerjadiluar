'use client';

import { FC, ReactElement, useState } from 'react';
import Link from 'next/link';
import { TContactMethod, TFAQ } from '../../../hooks/hubungi-kami/constant';

export const ContactCard: FC<TContactMethod> = (props): ReactElement => {
  const { icon, title, description, value, link, color } = props;
  const [copied, setCopied] = useState(false);

  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 hover:border-blue-500 text-blue-600',
    green: 'bg-green-50 border-green-200 hover:border-green-500 text-green-600',
    red: 'bg-red-50 border-red-200 hover:border-red-500 text-red-600',
    purple:
      'bg-purple-50 border-purple-200 hover:border-purple-500 text-purple-600',
  };

  const handleClick = (e: React.MouseEvent) => {
    // Jika telepon, copy nomor ke clipboard
    if (title === 'Telepon') {
      e.preventDefault();
      navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Link
      href={link}
      onClick={handleClick}
      className={`relative block p-6 rounded-2xl border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
        colorClasses[color as keyof typeof colorClasses]
      }`}
    >
      {/* Copied Notification */}
      {copied && (
        <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full animate-pulse">
          Tersalin!
        </div>
      )}

      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-neutral-900 text-lg font-bold mb-2">{title}</h3>
      <p className="text-neutral-600 text-[13px] mb-3">{description}</p>
      <p className="font-semibold text-[14px]">{value}</p>

      {title === 'Telepon' && (
        <p className="text-[11px] text-neutral-500 mt-2">Klik untuk menyalin</p>
      )}
    </Link>
  );
};

export const FAQItem: FC<TFAQ> = (props): ReactElement => {
  const { question, answer } = props;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-neutral-200 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left hover:text-red-base transition-colors"
      >
        <span className="text-neutral-900 font-bold text-[15px] pr-4">
          {question}
        </span>
        <span
          className={`text-red-base text-xl transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          ▼
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-neutral-600 text-[14px] leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export const ContactForm: FC = (): ReactElement => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert(
      'Terima kasih! Pesan Anda telah terkirim. Tim kami akan segera menghubungi Anda.'
    );
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-neutral-700 font-semibold text-[13px] mb-2"
        >
          Nama Lengkap <span className="text-red-base">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-red-base focus:outline-none transition-colors"
          placeholder="Masukkan nama lengkap"
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-neutral-700 font-semibold text-[13px] mb-2"
        >
          Email <span className="text-red-base">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-red-base focus:outline-none transition-colors"
          placeholder="nama@email.com"
        />
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="phone"
          className="block text-neutral-700 font-semibold text-[13px] mb-2"
        >
          Nomor Telepon <span className="text-red-base">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-red-base focus:outline-none transition-colors"
          placeholder="08xx-xxxx-xxxx"
        />
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="subject"
          className="block text-neutral-700 font-semibold text-[13px] mb-2"
        >
          Subjek <span className="text-red-base">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-red-base focus:outline-none transition-colors"
        >
          <option value="">Pilih subjek</option>
          <option value="pendaftaran">Pertanyaan Pendaftaran</option>
          <option value="paket">Informasi Paket</option>
          <option value="pembayaran">Pembayaran</option>
          <option value="teknis">Masalah Teknis</option>
          <option value="lainnya">Lainnya</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-neutral-700 font-semibold text-[13px] mb-2"
        >
          Pesan <span className="text-red-base">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-red-base focus:outline-none transition-colors resize-none"
          placeholder="Tulis pesan Anda di sini..."
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-red-base text-white font-bold text-[14px] py-3 px-6 rounded-xl hover:bg-crimson-base transition-all duration-200 shadow-md hover:shadow-lg"
      >
        Kirim Pesan
      </button>
    </form>
  );
};
