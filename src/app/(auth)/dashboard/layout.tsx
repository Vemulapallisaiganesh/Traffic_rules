'use client';

import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { Dock } from '@/components/ui/dock';
import { Home, LayoutDashboard, User, Settings } from 'lucide-react';

const dockItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: User, label: 'Profile', href: '/dashboard/profile' },
  { icon: Settings, label: 'Settings', href: '#' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[256px_1fr] bg-background">
      <Sidebar />
      <div className="flex flex-col relative">
        <Header />
        <main className="flex-1 overflow-auto p-4 sm:p-6 pb-24">
            {children}
        </main>
        
        {/* Floating Dock */}
        <div className="fixed bottom-6 left-0 right-0 z-50 pointer-events-none flex justify-center md:pl-[256px]">
          <div className="pointer-events-auto">
            <Dock items={dockItems} />
          </div>
        </div>
      </div>
    </div>
  );
}
