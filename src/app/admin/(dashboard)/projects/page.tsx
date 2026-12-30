import { redirect } from 'next/navigation';
import { ProjectsManager } from '@/components/admin/ProjectsManager';
import { getAdminSessionStatus } from '@/lib/auth/admin';

export const dynamic = 'force-dynamic';

export default async function AdminProjectsPage() {
  const session = await getAdminSessionStatus();
  if (session.status !== 'authorized') {
    redirect('/admin/login');
  }

  const { data } = await session.supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  return <ProjectsManager initialProjects={data ?? []} />;
}
