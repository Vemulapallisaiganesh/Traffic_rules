'use client';

import { UserNav } from '@/components/dashboard/user-nav';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { NavContent } from './sidebar';
import { LanguageSwitcher } from '../language-switcher';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[64px] lg:px-6">
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 md:hidden"
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0 w-64">
          <SheetHeader>
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <SheetDescription className="sr-only">
              A list of links to navigate the application.
            </SheetDescription>
          </SheetHeader>
          <NavContent onLinkClick={() => setIsMobileMenuOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="w-full flex-1">
        {/* Can add breadcrumbs or search here if needed */}
      </div>
      
      <div className="flex items-center gap-4">
        <LanguageSwitcher className="bg-primary/10 text-primary hover:bg-primary/20" />
        <UserNav />
      </div>
    </header>
  );
}
