import React from 'react';
import AppSidebar from '@/components/app-sidebar';
import AppHeader from '@/components/app-header';
import { SidebarProvider } from '@/components/ui/sidebar';

// Mock current user data
import users from '@/data/users.json';
const currentUser = users.find(u => u.id === 1);

export default function AppLayout({ children }: { children: React.ReactNode }) {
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
