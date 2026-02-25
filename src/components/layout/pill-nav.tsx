'use client';

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { Home, Info, MessageSquare, Phone } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const navLinks = [
  { id: 'home', href: '/', icon: Home },
  { id: 'about', href: '/about', icon: Info },
  { id: 'feedback', href: '/feedback', icon: MessageSquare },
  { id: 'contact', href: '/contact', icon: Phone },
];

export function PillNav() {
  const { language } = useLanguage();
  const t = translations[language];
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const activeIndex = navLinks.findIndex(link => link.href === pathname);
    const targetIndex = hoveredIndex !== null ? hoveredIndex : (activeIndex !== -1 ? activeIndex : null);

    if (targetIndex !== null && linksRef.current[targetIndex] && pillRef.current) {
      const target = linksRef.current[targetIndex];
      const { offsetLeft, offsetWidth } = target!;
      
      gsap.to(pillRef.current, {
        x: offsetLeft,
        width: offsetWidth,
        opacity: 1,
        duration: 0.35,
        ease: 'power3.out',
      });
    } else if (pillRef.current) {
      gsap.to(pillRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.inOut',
      });
    }
  }, [hoveredIndex, pathname]);

  return (
    <nav 
      ref={containerRef}
      className="relative hidden md:flex items-center bg-primary/20 backdrop-blur-sm rounded-full p-1 border border-white/10"
      onMouseLeave={() => setHoveredIndex(null)}
      role="navigation"
      aria-label="Main Navigation"
    >
      {/* Animated Pill Background */}
      <div
        ref={pillRef}
        className="absolute h-[calc(100%-8px)] top-1 bg-white/15 rounded-full pointer-events-none z-0 opacity-0"
        style={{ willChange: 'transform, width, opacity' }}
      />

      {navLinks.map((link, index) => (
        <Link
          key={link.id}
          href={link.href}
          ref={(el) => { linksRef.current[index] = el; }}
          onMouseEnter={() => setHoveredIndex(index)}
          className={cn(
            "relative z-10 flex items-center gap-2 px-4 py-1.5 text-sm font-medium transition-colors duration-200",
            (hoveredIndex === index || pathname === link.href) ? "text-white" : "text-primary-foreground/70 hover:text-primary-foreground"
          )}
        >
          <link.icon className="h-4 w-4" />
          {t.nav[link.id as keyof typeof t.nav]}
        </Link>
      ))}
    </nav>
  );
}