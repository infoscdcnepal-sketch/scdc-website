import type { Metadata } from 'next';
import {
  getTranslations,
  unstable_setRequestLocale,
} from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/navigation';
import { Section, SectionHeading } from '@/components/section';
import { StatsBar } from '@/components/stats-bar';
import { ReasonCard } from '@/components/reason-card';
import { ServiceCard } from '@/components/service-card';
import { AutomationCard } from '@/components/automation-card';
import { ProjectCard } from '@/components/project-card';
import { projects } from '@/lib/projects';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta.home' });
  return buildMetadata({
    locale,
    path: '',
    title: t('title'),
    description: t('description'),
  });
}

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  return <HomeContent locale={locale} />;
}

function HomeContent({ locale }: { locale: string }) {
  const t = useTranslations();
  const featured = projects.slice(0, 3);

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, [{ name: 'Home', path: '' }])} />

      {/* ── Hero: one statement, lead, two actions, four facts ──── */}
      <section className="flex flex-col bg-surface lg:min-h-[100svh]">
        <div className="wrap flex flex-1 flex-col pb-10 pt-[calc(var(--nav)+3rem)] lg:pb-16 lg:pt-[calc(var(--nav)+5rem)]">
          <h1 className="t-h1 max-w-5xl whitespace-pre-line">{t('hero.headline')}</h1>
          <p className="t-lead mt-6 max-w-2xl">{t('hero.subheadline')}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary">
              {t('hero.ctaSecondary')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/service-plan" className="btn btn-secondary">
              {t('hero.ctaPrimary')}
            </Link>
          </div>
          <p className="mt-6 max-w-2xl text-sm text-ink-muted">{t('hero.supportNote')}</p>
          <div className="mt-12 lg:mt-auto lg:pt-16">
            <StatsBar />
          </div>
        </div>
      </section>

      {/* ── Services overview ──────────────────────────────────── */}
      <Section>
        <SectionHeading
          title={t('servicesOverview.title')}
          subtitle={t('servicesOverview.subtitle')}
        />
        <div className="grid gap-6 lg:grid-cols-3">
          <ServiceCard service="shopDrawings" />
          <ServiceCard service="structuralDrawings" />
          <ServiceCard service="bimSupport" />
        </div>
        <div className="mt-6">
          <AutomationCard />
        </div>
      </Section>

      {/* ── Why SCDC preview ───────────────────────────────────── */}
      <Section className="bg-surface">
        <SectionHeading title={t('why.homeTitle')} subtitle={t('why.subtitle')} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {([1, 2, 3, 4] as const).map((i) => (
            <ReasonCard key={i} index={i} condensed />
          ))}
        </div>
        <div className="mt-10">
          <Link href="/why-scdc" className="btn btn-secondary">
            {t('common.learnMore')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* ── Portfolio, with the industries served as its closing row ── */}
      <Section>
        <SectionHeading
          title={t('portfolioCta.title')}
          subtitle={t('portfolioCta.subtitle')}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <h3 className="text-lg font-medium">{t('industries.title')}</h3>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-ink-muted">
            {Array.from({ length: 8 }, (_, i) => i + 1).map((i) => (
              <li key={i}>{t(`industries.items.${i}`)}</li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <Link href="/portfolio" className="btn btn-secondary">
            {t('common.viewAll')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* ── Workflow close: one flat dark band ─────────────────── */}
      <section className="bg-navy-deep pb-16 pt-20 text-white lg:pb-[72px] lg:pt-[120px]">
        <div className="wrap">
          <h2 className="t-h2 max-w-3xl text-white">{t('workflowCta.title')}</h2>
          <p className="mt-4 max-w-xl text-lg text-white/80">{t('workflowCta.body')}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/service-flowchart" className="btn btn-primary">
              {t('workflowCta.button')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn btn-on-dark">
              {t('hero.ctaSecondary')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
