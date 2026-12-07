'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { Link, usePathname } from '@/navigation';
import { LanguageToggle } from '@/components/language-toggle';
import { cn } from '@/lib/utils';

const navItems = [
  { key: 'services', href: '/services' },
  { key: 'whyScdc', href: '/why-scdc' },
  { key: 'portfolio', href: '/portfolio' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
] as const;

/**
 * Fixed, opaque header with a hairline. It looks the same at every scroll
 * depth: no transparency, blur, shrink or colour flip.
 */
export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-[var(--nav)] items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3" aria-label="SCDC — Home">
          <Image
            src="/scdc-logo.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
            priority
          />
          <span className="leading-tight">
            <span className="block text-xl font-semibold tracking-tight text-ink">SCDC</span>
            <span className="block text-[13px] text-ink-muted">
              {t('common.engineeringFirm')}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navItems.map((item) => {
            const current = pathname.startsWith(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={current ? 'page' : undefined}
                className={cn(
                  'relative whitespace-nowrap py-2 text-[15px] font-medium transition-colors hover:text-ink',
                  current
                    ? 'text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-accent'
                    : 'text-ink-muted'
                )}
              >
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <LanguageToggle />
          </div>
          <Link href="/contact" className="btn btn-primary hidden h-11 px-5 text-[15px] sm:inline-flex">
            {t('common.getQuote')}
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded border border-ink/25 text-ink lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="border-t border-line bg-white lg:hidden" aria-label="Mobile">
          <div className="wrap py-2">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="flex h-14 items-center border-b border-line text-lg font-medium text-ink"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            <div className="flex items-center justify-between gap-4 py-5">
              <LanguageToggle />
              <Link href="/contact" className="btn btn-primary h-11 px-5 text-[15px]">
                {t('common.getQuote')}
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
