import React from 'react';
import AppSidebar from '@/components/app-sidebar';
import AppHeader from '@/components/app-header';
import { SidebarProvider } from '@/components/ui/sidebar';
import { getUsers } from '@/lib/data';
import { cookies } from 'next/headers';


export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const users = await getUsers();
  const userIdCookie = cookies().get('currentUserId');
  const currentUserId = userIdCookie ? parseInt(userIdCookie.value) : 1;
  const currentUser = users.find(u => u.id === currentUserId) || users.find(u => u.id === 1);

  if (!currentUser) {
    return <div>User not found.</div>;
  }
  
  return (
    <SidebarProvider>
        <div className="flex min-h-screen bg-background">
            <AppSidebar />
            <div className="flex-1 flex flex-col">
                <AppHeader user={currentUser} />
                <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    </SidebarProvider>
  );
}
