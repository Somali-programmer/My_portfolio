import { redirect } from 'next/navigation';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';
import { getAdminSessionStatus } from '@/lib/auth/admin';

export const dynamic = 'force-dynamic';

export default async function AdminLoginPage() {
  const session = await getAdminSessionStatus();

  if (session.status === 'authorized') {
    redirect('/admin');
  }

  return (
    <AdminLoginForm
      mode={session.status}
      signedInEmail={session.status === 'forbidden' ? session.email : undefined}
    />
  );
}
