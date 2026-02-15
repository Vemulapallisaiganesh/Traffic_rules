import { UserNav } from '@/components/dashboard/user-nav';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { Sidebar } from './sidebar';

export function Header() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
       <div className="md:hidden">
        <Sidebar />
       </div>
      <div className="w-full flex-1">
        {/* Can add breadcrumbs or search here if needed */}
      </div>
      <UserNav />
    </header>
  );
}
