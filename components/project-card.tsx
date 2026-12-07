import { useTranslations } from 'next-intl';
import { structureLabels, type Project } from '@/lib/projects';

export function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations('portfolio');
  const tc = useTranslations('common');

  return (
    <article className="card flex h-full flex-col p-6 lg:p-8">
      <p className="flex items-center justify-between gap-4 text-sm text-ink-muted">
        <span className="rounded border border-line px-2 py-0.5 font-medium text-ink">
          {structureLabels[project.structure]}
        </span>
        <span>{t(`projects.${project.id}.type`)}</span>
      </p>
      <h3 className="mt-5 text-xl">{t(`projects.${project.id}.title`)}</h3>
      <dl className="mt-5 flex-1 space-y-3 border-t border-line pt-5 text-sm">
        <div className="grid grid-cols-[5.5rem_1fr] gap-3">
          <dt className="text-ink-muted">{t('scopeLabel')}</dt>
          <dd>{t(`projects.${project.id}.scope`)}</dd>
        </div>
        <div className="grid grid-cols-[5.5rem_1fr] gap-3">
          <dt className="text-ink-muted">{t('durationLabel')}</dt>
          <dd>{tc('months', { count: project.durationMonths })}</dd>
        </div>
      </dl>
    </article>
  );
}
