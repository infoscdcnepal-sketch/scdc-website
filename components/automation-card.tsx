import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/navigation';
import { Badge } from '@/components/ui/badge';

const TECH = [1, 2, 3, 4, 5] as const;

/**
 * Full-width card for the automation service. It sits under the three
 * drawing-service cards, which carry sample images this service does not have.
 */
export function AutomationCard() {
  const t = useTranslations('services.automation');
  const tc = useTranslations('common');

  return (
    <Link
      href="/services/automation"
      className="card group grid gap-6 p-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:p-8"
    >
      <div>
        <p className="text-sm text-ink-muted">{t('cardLabel')}</p>
        <h3 className="mt-2 text-xl">{t('title')}</h3>
        <p className="mt-3 max-w-2xl text-ink-muted">{t('cardBody')}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {TECH.map((i) => (
            <li key={i}>
              <Badge>{t(`tech.${i}`)}</Badge>
            </li>
          ))}
        </ul>
      </div>
      <span className="inline-flex items-center gap-2 font-medium text-accent">
        {tc('learnMore')}
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
