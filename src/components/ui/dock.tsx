'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  MotionValue,
} from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface DockProps {
  items: {
    icon: React.ElementType;
    label: string;
    href: string;
  }[];
  className?: string;
}

const DEFAULT_WIDTH = 48;
const DEFAULT_MAGNIFICATION = 80;
const DEFAULT_DISTANCE = 140;

export function Dock({
  items,
  className,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        'mx-auto flex h-[72px] items-end gap-4 rounded-2xl border bg-black/80 px-4 pb-3 shadow-2xl backdrop-blur-md dark:border-white/10',
        className
      )}
      role="navigation"
      aria-label="Application Dock"
    >
      {items.map((item, idx) => (
        <DockItem
          key={idx}
          mouseX={mouseX}
          icon={item.icon}
          label={item.label}
          href={item.href}
        />
      ))}
    </motion.div>
  );
}

function DockItem({
  mouseX,
  icon: Icon,
  label,
  href,
}: {
  mouseX: MotionValue;
  icon: React.ElementType;
  label: string;
  href: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(
    distance,
    [-DEFAULT_DISTANCE, 0, DEFAULT_DISTANCE],
    [DEFAULT_WIDTH, DEFAULT_MAGNIFICATION, DEFAULT_WIDTH]
  );

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <Link href={href} aria-label={label}>
      <motion.div
        ref={ref}
        style={{ width }}
        className="group relative aspect-square rounded-xl bg-white/5 flex items-center justify-center border border-white/10 transition-colors hover:bg-white/10 hover:border-white/20 active:scale-95"
      >
        <Icon className="h-6 w-6 text-white/70 group-hover:text-white transition-colors" />
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap backdrop-blur-sm border border-white/5">
          {label}
        </span>
      </motion.div>
    </Link>
  );
}
