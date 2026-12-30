import { redirect } from 'next/navigation';
import { CredentialsManager } from '@/components/admin/CredentialsManager';
import { getAdminSessionStatus } from '@/lib/auth/admin';

export const dynamic = 'force-dynamic';

export default async function AdminCredentialsPage() {
  const session = await getAdminSessionStatus();
  if (session.status !== 'authorized') {
    redirect('/admin/login');
  }

  const { data } = await session.supabase
    .from('credentials')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('issued_at', { ascending: false });

  return <CredentialsManager initialCredentials={data ?? []} />;
}
