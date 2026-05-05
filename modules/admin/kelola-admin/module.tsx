'use client';

import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Shield, User } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';

type TRole = 'superadmin' | 'admin';

interface TAdmin {
  id: string;
  nama: string;
  email: string;
  role: TRole;
  status: 'aktif' | 'nonaktif';
  bergabung: string;
}

interface TAdminForm {
  nama: string;
  email: string;
  password: string;
  role: TRole;
}

const MOCK_ADMINS: TAdmin[] = [
  {
    id: '1',
    nama: 'Super Admin',
    email: 'admin@kerjadiluar.id',
    role: 'superadmin',
    status: 'aktif',
    bergabung: '2025-01-01',
  },
  {
    id: '2',
    nama: 'Staff Operasional',
    email: 'staff@kerjadiluar.id',
    role: 'admin',
    status: 'aktif',
    bergabung: '2025-03-15',
  },
  {
    id: '3',
    nama: 'Admin Rekrutmen',
    email: 'rekrutmen@kerjadiluar.id',
    role: 'admin',
    status: 'nonaktif',
    bergabung: '2025-06-01',
  },
];

const ROLE_BADGE: Record<TRole, string> = {
  superadmin: 'bg-purple-100 text-purple-700',
  admin: 'bg-blue-100 text-blue-700',
};

const ROLE_LABEL: Record<TRole, string> = {
  superadmin: 'Super Admin',
  admin: 'Admin',
};

function TableSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-10 bg-gray-100 rounded-lg mb-3" />
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-16 bg-gray-50 rounded-lg mb-2" />
      ))}
    </div>
  );
}

const EMPTY_FORM: TAdminForm = { nama: '', email: '', password: '', role: 'admin' };

export default function KelolaAdminModule() {
  const [admins, setAdmins] = useState<TAdmin[]>(MOCK_ADMINS);
  const [search, setSearch] = useState('');
  const [isLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<TAdmin | null>(null);
  const [form, setForm] = useState<TAdminForm>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; id: string | null }>({
    show: false,
    id: null,
  });

  const filtered = admins.filter(
    (a) =>
      a.nama.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = () => {
    setEditingAdmin(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const handleEdit = (admin: TAdmin) => {
    setEditingAdmin(admin);
    setForm({ nama: admin.nama, email: admin.email, password: '', role: admin.role });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 500));

    if (editingAdmin) {
      setAdmins((prev) =>
        prev.map((a) =>
          a.id === editingAdmin.id ? { ...a, nama: form.nama, email: form.email, role: form.role } : a
        )
      );
      toast.success('Admin berhasil diperbarui!', {
        duration: 3000,
        position: 'top-right',
        style: { background: '#10B981', color: '#fff', padding: '16px', borderRadius: '8px' },
      });
    } else {
      const newAdmin: TAdmin = {
        id: String(Date.now()),
        nama: form.nama,
        email: form.email,
        role: form.role,
        status: 'aktif',
        bergabung: new Date().toISOString().split('T')[0],
      };
      setAdmins((prev) => [...prev, newAdmin]);
      toast.success('Admin berhasil ditambahkan!', {
        duration: 3000,
        position: 'top-right',
        style: { background: '#10B981', color: '#fff', padding: '16px', borderRadius: '8px' },
      });
    }

    setIsSaving(false);
    setShowForm(false);
    setEditingAdmin(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = (id: string) => {
    setDeleteConfirm({ show: true, id });
  };

  const confirmDelete = async () => {
    if (!deleteConfirm.id) return;
    await new Promise((r) => setTimeout(r, 500));
    setAdmins((prev) => prev.filter((a) => a.id !== deleteConfirm.id));
    toast.success('Admin berhasil dihapus!', {
      duration: 3000,
      position: 'top-right',
      style: { background: '#10B981', color: '#fff', padding: '16px', borderRadius: '8px' },
    });
    setDeleteConfirm({ show: false, id: null });
  };

  return (
    <>
      <Toaster />
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Admin</h1>
          <p className="text-gray-600 mt-1">Manajemen akun admin dan hak akses sistem</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          Tambah Admin
        </button>
      </div>

      {/* Search */}
      <div className="mb-4 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Cari nama atau email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
        />
      </div>

      {/* Table */}
      {isLoading ? (
        <TableSkeleton />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Nama</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Email</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Role</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Bergabung</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-400">
                      <User className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                      Tidak ada admin ditemukan
                    </td>
                  </tr>
                ) : (
                  filtered.map((admin) => (
                    <tr key={admin.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                            {admin.nama.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">{admin.nama}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{admin.email}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${ROLE_BADGE[admin.role]}`}
                        >
                          <Shield className="w-3 h-3" />
                          {ROLE_LABEL[admin.role]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            admin.status === 'aktif'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {admin.status === 'aktif' ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500">
                        {new Date(admin.bergabung).toLocaleDateString('id-ID')}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleEdit(admin)}
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(admin.id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Hapus"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                {editingAdmin ? 'Edit Admin' : 'Tambah Admin Baru'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="admin@kerjadiluar.id"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password {editingAdmin && <span className="text-gray-400">(kosongkan jika tidak diubah)</span>}
                  </label>
                  <input
                    type="password"
                    required={!editingAdmin}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="Minimal 8 karakter"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value as TRole })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="admin">Admin</option>
                    <option value="superadmin">Super Admin</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingAdmin(null);
                      setForm(EMPTY_FORM);
                    }}
                    className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {isSaving ? 'Menyimpan...' : editingAdmin ? 'Simpan Perubahan' : 'Tambah Admin'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirm.show}
        title="Yakin ingin menghapus admin?"
        message="Akun admin yang dihapus tidak dapat dikembalikan. Pastikan Anda yakin sebelum melanjutkan."
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ show: false, id: null })}
        variant="danger"
      />
    </div>
    </>
  );
}
