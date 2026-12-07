import type { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/navigation';
import { Section, SectionHeading } from '@/components/section';
import { Badge } from '@/components/ui/badge';
import { JsonLd, breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

const PATH = '/services/automation';
const AREAS = [1, 2, 3, 4, 5, 6, 7] as const;
const TECH = [1, 2, 3, 4, 5] as const;
const STEPS = [1, 2, 3, 4] as const;

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta.automation' });
  return buildMetadata({
    locale,
    path: PATH,
    title: t('title'),
    description: t('description'),
  });
}

export default async function AutomationPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'services.automation' });
  const tc = await getTranslations({ locale, namespace: 'common' });

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            locale,
            path: PATH,
            name: t('title'),
            description: t('lead'),
          }),
          breadcrumbSchema(locale, [
            { name: 'Home', path: '' },
            { name: 'Services', path: '/services' },
            { name: t('title'), path: PATH },
          ]),
        ]}
      />

      <section className="page-hero">
        <div className="wrap">
          <h1 className="t-h1-page max-w-4xl">{t('title')}</h1>
          <p className="t-lead mt-5 max-w-2xl">{t('lead')}</p>
        </div>
      </section>

      {/* What we build */}
      <Section>
        <SectionHeading title={t('areasTitle')} />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((i) => (
            <li key={i} className="card p-6 lg:p-8">
              <p className="text-sm font-medium text-accent">{String(i).padStart(2, '0')}</p>
              <h3 className="mt-3 text-xl">{t(`areas.${i}.title`)}</h3>
              <p className="mt-3 text-ink-muted">{t(`areas.${i}.desc`)}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Technologies and experience */}
      <Section className="bg-surface">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="t-h2">{t('techTitle')}</h2>
            <ul className="mt-8 flex flex-wrap gap-3">
              {TECH.map((i) => (
                <li key={i}>
                  <Badge className="px-4 py-2 text-base">{t(`tech.${i}`)}</Badge>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl">{t('experienceTitle')}</h2>
            <p className="mt-4 border-l-2 border-accent pl-6 text-lg leading-relaxed">
              {t('experience')}
            </p>
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section>
        <SectionHeading title={t('processTitle')} />
        <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((i) => (
            <li key={i} className="border-t border-ink/20 pt-4">
              <p className="text-sm font-medium text-accent">{String(i).padStart(2, '0')}</p>
              <h3 className="mt-2 text-xl">{t(`steps.${i}.title`)}</h3>
              <p className="mt-2 text-ink-muted">{t(`steps.${i}.desc`)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-3xl text-sm text-ink-muted">{t('note')}</p>
      </Section>

      {/* CTA */}
      <Section className="pt-0 lg:pt-0">
        <div className="rounded-md bg-navy-deep p-8 text-white sm:p-14">
          <h2 className="t-h2 text-white">{t('ctaTitle')}</h2>
          <p className="mt-4 max-w-xl text-lg text-white/80">{t('ctaBody')}</p>
          <Link href="/contact" className="btn btn-primary mt-8">
            {tc('contactUs')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
