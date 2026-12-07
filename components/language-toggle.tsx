'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/navigation';
import { cn } from '@/lib/utils';

/** EN | 日本語 toggle. Switches the locale prefix while keeping the current path. */
export function LanguageToggle() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (next: 'en' | 'ja') => {
    if (next !== locale) router.replace(pathname, { locale: next });
  };

  const base = 'flex h-9 items-center px-3 text-sm font-medium transition-colors';
  const active = 'bg-surface text-ink';
  const inactive = 'text-ink-muted hover:text-ink';

  return (
    <div
      className="flex items-center overflow-hidden rounded border border-line"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => switchTo('en')}
        className={cn(base, locale === 'en' ? active : inactive)}
        aria-pressed={locale === 'en'}
        lang="en"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchTo('ja')}
        className={cn(base, 'border-l border-line', locale === 'ja' ? active : inactive)}
        aria-pressed={locale === 'ja'}
        lang="ja"
      >
        日本語
      </button>
    </div>
  );
}
