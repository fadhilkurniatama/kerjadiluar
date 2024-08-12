import { FC } from "react";
import { FaPlus } from "react-icons/fa";
import { FaTicket } from "react-icons/fa6";

export const LaporanDanBantuanSection: FC = () => {
  return (
    <main className="bg-white px-8 pt-8 pb-14 rounded-md shadow-sm min-h-[60vh]">
      {/* Header Section */}
      <div className="pb-4 mb-8 border-b-2 border-b-neutral-200 flex items-center justify-between">
        <span className="text-xl font-bold text-neutral-800 flex items-center">
          <FaTicket className="mr-2" />
          Bantuan dan Laporan
        </span>
        <button className="bg-slate-500 text-white px-4 py-2 rounded-md flex items-center hover:bg-slate-600 transition-colors duration-200">
          <FaPlus className="mr-2" />
          Buat Bantuan atau Laporan
        </button>
      </div>

      {/* Table Section */}
      <div className="flex flex-1 flex-col gap-4">
        <div className="border shadow-sm rounded-lg overflow-hidden">
          <div className="relative w-full overflow-auto">
            <table className="w-full text-sm caption-bottom">
              <thead className="bg-gray-50">
                <tr className="border-b transition-colors hover:bg-gray-100">
                  <th className="h-12 px-4 text-left font-medium text-gray-600">Isu</th>
                  <th className="h-12 px-4 text-left font-medium text-gray-600">Subjek</th>
                  <th className="h-12 px-4 text-left font-medium text-gray-600 hidden md:table-cell">Penugasan</th>
                  <th className="h-12 px-4 text-left font-medium text-gray-600 hidden md:table-cell">Prioritas</th>
                  <th className="h-12 px-4 text-left font-medium text-gray-600 hidden md:table-cell">Status</th>
                  <th className="h-12 px-4 text-left font-medium text-gray-600">Dibuat</th>
                </tr>
              </thead>
              <tbody className="[&>tr:last-child]:border-0">
                {/* Contoh baris */}
                {[
                  { issue: "#3210", subject: "Website tidak dapat dimuat", assignee: "John Doe", priority: "Tinggi", status: "Terbuka", created: "2023-04-15" },
                  { issue: "#3209", subject: "Proses checkout tidak berfungsi", assignee: "Jane Smith", priority: "Tinggi", status: "Tertutup", created: "2023-04-12" },
                  { issue: "#3204", subject: "Harga produk tidak tepat", assignee: "Bob Johnson", priority: "Sedang", status: "Terbuka", created: "2023-04-05" },
                  { issue: "#3203", subject: "Alamat pengiriman tidak tersimpan", assignee: "John Doe", priority: "Rendah", status: "Tertutup", created: "2023-03-30" },
                  { issue: "#3202", subject: "Kode kupon tidak berfungsi", assignee: "Jane Smith", priority: "Tinggi", status: "Tertutup", created: "2023-03-25" },
                  { issue: "#3201", subject: "Tidak dapat masuk", assignee: "Bob Johnson", priority: "Sedang", status: "Terbuka", created: "2023-03-20" },
                ].map((row, index) => (
                  <tr key={index} className="border-b transition-colors hover:bg-gray-100">
                    <td className="p-4 font-medium">{row.issue}</td>
                    <td className="p-4">{row.subject}</td>
                    <td className="p-4 hidden md:table-cell">{row.assignee}</td>
                    <td className="p-4 hidden md:table-cell">
                      <div className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${row.priority === "Tinggi" ? "bg-red-500 text-white" : "bg-yellow-500 text-black"} transition-colors`}>
                        {row.priority}
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <div className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${row.status === "Terbuka" ? "bg-green-500 text-white" : "bg-gray-500 text-white"} transition-colors`}>
                        {row.status}
                      </div>
                    </td>
                    <td className="p-4 text-right">{row.created}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};
