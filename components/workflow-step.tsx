import { useTranslations } from 'next-intl';

/** One numbered row of the workflow list, closed by a hairline. */
export function WorkflowStep({
  index,
  isLast,
}: {
  index: number;
  isLast: boolean;
}) {
  const t = useTranslations('workflow.steps');

  return (
    <li
      className={
        'grid grid-cols-[3rem_1fr] gap-x-4 py-6 sm:grid-cols-[5rem_1fr]' +
        (isLast ? '' : ' border-b border-line')
      }
    >
      <span className="text-xl font-medium text-accent">{String(index).padStart(2, '0')}</span>
      <div>
        <h3 className="text-xl">{t(`${index}.title`)}</h3>
        <p className="mt-2 text-ink-muted">{t(`${index}.desc`)}</p>
      </div>
    </li>
  );
}
