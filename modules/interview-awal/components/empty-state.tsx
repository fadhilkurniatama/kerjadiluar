import { CalendarX } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <CalendarX className="h-16 w-16 text-gray-300 mb-4" />
      <h3 className="text-xl font-semibold text-gray-700 mb-2">
        Belum Ada Interview
      </h3>
      <p className="text-gray-400 max-w-sm">
        Kamu belum memiliki jadwal interview. Jadwal akan muncul setelah kamu
        di-match dengan lowongan.
      </p>
    </div>
  );
}
