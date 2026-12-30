import { redirect } from 'next/navigation';
import { MessagesManager } from '@/components/admin/MessagesManager';
import { getAdminSessionStatus } from '@/lib/auth/admin';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage() {
  const session = await getAdminSessionStatus();
  if (session.status !== 'authorized') {
    redirect('/admin/login');
  }

  const { data } = await session.supabase
    .from('contact_submissions')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  return <MessagesManager initialMessages={data ?? []} />;
}
