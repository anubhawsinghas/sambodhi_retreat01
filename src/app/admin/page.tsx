import type { Metadata } from 'next';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';
import { getAdminAuthConfigStatus, getAdminSession } from '@/lib/admin-auth';
import { getAdminDashboardData } from '@/lib/admin-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Panel',
  description:
    'Operational dashboard for Sambodhi Retreat Bodhgaya & Dhanbad bookings, rooms, event venues, dining menu, and system configuration.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    const authStatus = getAdminAuthConfigStatus();
    return (
      <AdminLoginForm
        customCredentialsConfigured={authStatus.customCredentialsConfigured}
      />
    );
  }

  const data = await getAdminDashboardData();
  return (
    <AdminDashboardClient
      data={data}
      adminUsername={session.username}
      adminRole={session.role}
    />
  );
}
