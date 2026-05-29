'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useGameState } from '@/lib/gameState';
import { XPBar } from './XPBar';
import { cn } from '@/lib/utils';

export function NavBar() {
  const pathname = usePathname();
  const { candidateName, mounted } = useGameState();

  const links = [
    { href: '/dashboard', label: 'Mission Control' },
    { href: '/leaderboard', label: 'Leaderboard' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-lg font-black tracking-tight text-[#f7b500]">CoinDCX</span>
          <span className="text-xs text-white/40 hidden sm:block">Post Offer</span>
        </Link>

        <div className="hidden sm:flex items-center gap-1">
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm transition-colors',
                pathname === link.href
                  ? 'bg-white/10 text-white'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {mounted && candidateName && (
            <span className="text-sm text-white/60 hidden sm:block">{candidateName}</span>
          )}
          <XPBar />
        </div>
      </div>
    </nav>
  );
}
