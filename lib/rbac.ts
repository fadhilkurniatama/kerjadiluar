type Role = 'admin' | 'superadmin';
type Action = 'read' | 'write' | 'crud' | 'delete' | 'approve';

const SUPERADMIN_ONLY = new Set([
  'laporan', 'audit-log', 'notifikasi-broadcast', 'pengaturan', 'kelola-admin',
  'paket-crud', 'pembiayaan-approve',
]);

const ADMIN_READONLY = new Set(['paket', 'pembiayaan-skema']);

export function hasPermission(role: Role, module: string, action: Action): boolean {
  if (role === 'superadmin') return true;

  if (SUPERADMIN_ONLY.has(module)) return false;

  if (ADMIN_READONLY.has(module)) return action === 'read';

  return true;
}

export function isSuperadminOnly(module: string): boolean {
  return SUPERADMIN_ONLY.has(module);
}
