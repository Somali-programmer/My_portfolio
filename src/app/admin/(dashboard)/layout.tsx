import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { getAdminSessionStatus } from '@/lib/auth/admin';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getAdminSessionStatus();

  if (session.status !== 'authorized') {
    redirect('/admin/login');
  }

  return <AdminShell userEmail={session.email}>{children}</AdminShell>;
}
