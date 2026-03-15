export type AdminRole = 'superadmin' | 'admin' | 'viewer';
export type UserRole = 'peserta';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: 'active' | 'inactive';
  lastLogin?: string;
};
