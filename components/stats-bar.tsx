import { useTranslations } from 'next-intl';

const stats = [
  { value: 'projectsValue', label: 'projects' },
  { value: 'satisfactionValue', label: 'satisfaction' },
  { value: 'structuresValue', label: 'structures' },
  { value: 'responseValue', label: 'response' },
] as const;

/** Four facts in one row: a hairline above each, no boxes. */
export function StatsBar() {
  const t = useTranslations('stats');

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="border-t border-ink/20 pt-4">
          <dd className="text-[1.75rem] font-medium leading-tight tracking-tight text-ink">
            {t(stat.value)}
          </dd>
          <dt className="mt-1 text-sm text-ink-muted">{t(stat.label)}</dt>
        </div>
      ))}
    </dl>
  );
}
