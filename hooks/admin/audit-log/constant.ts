import { TAuditLog } from './type.d';

export const MOCK_AUDIT_LOGS: TAuditLog[] = [
  { id: 'al-001', adminId: 'a-001', adminName: 'Admin A', action: 'APPROVE', target: 'Peserta: Ahmad Rizki Pratama', detail: 'Dokumen paspor disetujui', createdAt: '2026-04-15T09:15:00Z' },
  { id: 'al-002', adminId: 'a-002', adminName: 'Admin B', action: 'REJECT', target: 'Matching: m-003', detail: 'CV ditolak — skor bahasa kurang', createdAt: '2026-04-15T09:00:00Z' },
  { id: 'al-003', adminId: 'a-001', adminName: 'Admin A', action: 'UPDATE', target: 'Peserta: Siti Nurhaliza', detail: 'Pipeline step diperbarui ke tahap 6', createdAt: '2026-04-14T16:30:00Z' },
  { id: 'al-004', adminId: 'a-003', adminName: 'Superadmin', action: 'CREATE', target: 'Lowongan: Software Engineer Tokyo', detail: 'Lowongan baru ditambahkan', createdAt: '2026-04-14T14:00:00Z' },
  { id: 'al-005', adminId: 'a-002', adminName: 'Admin B', action: 'ASSIGN', target: 'Tiket: t-002', detail: 'Tiket ditugaskan ke Admin A', createdAt: '2026-04-14T13:45:00Z' },
  { id: 'al-006', adminId: 'a-001', adminName: 'Admin A', action: 'LOGIN', target: 'System', detail: 'Login dari IP 192.168.1.1', createdAt: '2026-04-14T08:00:00Z' },
  { id: 'al-007', adminId: 'a-003', adminName: 'Superadmin', action: 'DELETE', target: 'Post: post-005', detail: 'Post spam dihapus dari komunitas', createdAt: '2026-04-13T17:00:00Z' },
  { id: 'al-008', adminId: 'a-001', adminName: 'Admin A', action: 'APPROVE', target: 'Matching: m-002', detail: 'Matching disetujui untuk lanjut ke interview', createdAt: '2026-04-13T15:00:00Z' },
  { id: 'al-009', adminId: 'a-002', adminName: 'Admin B', action: 'UPDATE', target: 'Wawancara: w-003', detail: 'Hasil wawancara diperbarui: Lulus', createdAt: '2026-04-13T14:30:00Z' },
  { id: 'al-010', adminId: 'a-003', adminName: 'Superadmin', action: 'CREATE', target: 'Admin User: Admin C', detail: 'Akun admin baru dibuat dengan role Admin', createdAt: '2026-04-13T10:00:00Z' },
  { id: 'al-011', adminId: 'a-001', adminName: 'Admin A', action: 'UPDATE', target: 'Pelatihan: Bahasa Jepang N3', detail: 'Kapasitas diperbarui dari 20 ke 30 peserta', createdAt: '2026-04-12T11:00:00Z' },
  { id: 'al-012', adminId: 'a-002', adminName: 'Admin B', action: 'APPROVE', target: 'Visa: Budi Santoso', detail: 'Pengajuan visa disetujui untuk proses', createdAt: '2026-04-12T09:30:00Z' },
  { id: 'al-013', adminId: 'a-003', adminName: 'Superadmin', action: 'UPDATE', target: 'Pengaturan Sistem', detail: 'Nama situs diperbarui', createdAt: '2026-04-11T16:00:00Z' },
  { id: 'al-014', adminId: 'a-001', adminName: 'Admin A', action: 'CREATE', target: 'Wawancara: Dewi Rahayu', detail: 'Wawancara dijadwalkan 20 April 2026', createdAt: '2026-04-11T14:00:00Z' },
  { id: 'al-015', adminId: 'a-002', adminName: 'Admin B', action: 'REJECT', target: 'Peserta: Eko Prasetyo', detail: 'Dokumen CV ditolak — format tidak sesuai', createdAt: '2026-04-11T11:00:00Z' },
  { id: 'al-016', adminId: 'a-001', adminName: 'Admin A', action: 'LOGIN', target: 'System', detail: 'Login dari IP 10.0.0.5', createdAt: '2026-04-11T08:00:00Z' },
  { id: 'al-017', adminId: 'a-003', adminName: 'Superadmin', action: 'DELETE', target: 'Lowongan: Cook Tokyo (Closed)', detail: 'Lowongan expired dihapus', createdAt: '2026-04-10T15:00:00Z' },
  { id: 'al-018', adminId: 'a-002', adminName: 'Admin B', action: 'ASSIGN', target: 'Tiket: t-006', detail: 'Tiket ditugaskan ke Admin C', createdAt: '2026-04-10T13:00:00Z' },
  { id: 'al-019', adminId: 'a-001', adminName: 'Admin A', action: 'UPDATE', target: 'Repatriasi: Ivan Setiawan', detail: 'Status diperbarui ke Tiket Diproses', createdAt: '2026-04-10T10:00:00Z' },
  { id: 'al-020', adminId: 'a-003', adminName: 'Superadmin', action: 'CREATE', target: 'Paket: Enterprise Plan', detail: 'Paket harga Enterprise ditambahkan', createdAt: '2026-04-09T09:00:00Z' },
];
