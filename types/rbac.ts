import { AdminRole } from './roles';

export type Permission = 'read' | 'write' | 'crud' | 'review' | 'moderate' | 'none';

export type ModulePermissions = Record<AdminRole, Permission>;

export const RBAC_MAP: Record<string, ModulePermissions> = {
  dashboard:            { superadmin: 'read',     admin: 'read',     viewer: 'read' },
  peserta:              { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  lowongan:             { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  lamaran:              { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  matching:             { superadmin: 'review',   admin: 'review',   viewer: 'read' },
  rekrutmen:            { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  pelatihan:            { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  'program-persiapan':  { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  'tes-sertifikasi':    { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  pembekalan:           { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  wawancara:            { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  kontrak:              { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  visa:                 { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  akomodasi:            { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  perjalanan:           { superadmin: 'crud',     admin: 'write',    viewer: 'read' },
  pembiayaan:           { superadmin: 'crud',     admin: 'review',   viewer: 'read' },
  paket:                { superadmin: 'crud',     admin: 'read',     viewer: 'read' },
  komunitas:            { superadmin: 'crud',     admin: 'moderate', viewer: 'read' },
  'bantuan-darurat':    { superadmin: 'crud',     admin: 'write',    viewer: 'read' },
  'customer-care':      { superadmin: 'crud',     admin: 'write',    viewer: 'read' },
  repatriasi:           { superadmin: 'crud',     admin: 'write',    viewer: 'read' },
  'cara-kerja':         { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  'solusi-lengkap':     { superadmin: 'crud',     admin: 'crud',     viewer: 'read' },
  laporan:              { superadmin: 'crud',     admin: 'none',     viewer: 'none' },
  pengaturan:           { superadmin: 'crud',     admin: 'none',     viewer: 'none' },
  'kelola-admin':       { superadmin: 'crud',     admin: 'none',     viewer: 'none' },
  notifikasi:           { superadmin: 'crud',     admin: 'none',     viewer: 'none' },
  'audit-log':          { superadmin: 'read',     admin: 'none',     viewer: 'none' },
};

export function hasPermission(
  role: AdminRole,
  module: string,
  requiredPermission: Permission
): boolean {
  const modulePerms = RBAC_MAP[module];
  if (!modulePerms) return false;

  const userPerm = modulePerms[role];
  if (userPerm === 'none') return false;
  if (requiredPermission === 'read') return true;
  if (requiredPermission === 'write') return ['write', 'crud', 'review', 'moderate'].includes(userPerm);
  if (requiredPermission === 'crud') return userPerm === 'crud';
  return userPerm === requiredPermission;
}
