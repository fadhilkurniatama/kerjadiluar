import { useSession } from 'next-auth/react';
import { hasPermission, Permission } from '../../types/rbac';
import { AdminRole } from '../../types/roles';

export function useRBAC() {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role as AdminRole || 'viewer';

  return {
    role,
    can: (module: string, permission: Permission) => hasPermission(role, module, permission),
    isSuperadmin: role === 'superadmin',
    isAdmin: role === 'admin' || role === 'superadmin',
  };
}
