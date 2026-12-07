import type { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { Link } from '@/navigation';
import { Section } from '@/components/section';
import { FadeIn } from '@/components/fade-in';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta.plans' });
  return buildMetadata({
    locale,
    path: '/service-plan',
    title: t('title'),
    description: t('description'),
  });
}

const planDefs = [
  { key: 'basic', features: 4, highlighted: false },
  { key: 'standard', features: 5, highlighted: true },
  { key: 'premium', features: 5, highlighted: false },
] as const;

export default function ServicePlanPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: 'Home', path: '' },
          { name: 'Service Plans', path: '/service-plan' },
        ])}
      />
      <PlansContent />
    </>
  );
}

function PlansContent() {
  const t = useTranslations('plans');

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <FadeIn>
            <h1 className="t-h1-page max-w-4xl">
              {t('title')}
            </h1>
            <p className="t-lead mt-5 max-w-2xl">{t('subtitle')}</p>
          </FadeIn>
        </div>
      </section>

      <Section>
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {planDefs.map((plan, i) => (
            <FadeIn key={plan.key} delay={i * 0.1} className="h-full">
              <article
                className={cn(
                  'relative flex h-full flex-col rounded-md bg-white p-8 border border-line',
                  plan.highlighted && 'border-accent ring-1 ring-accent'
                )}
              >
                {plan.highlighted && (
                  <span className="mb-4 inline-flex w-fit rounded bg-accent px-2.5 py-1 text-[13px] font-medium text-white">
                    {t('mostPopular')}
                  </span>
                )}
                <h2 className="text-2xl">
                  {t(`${plan.key}.name`)}
                </h2>
                <p className="mt-3 text-ink-muted">{t(`${plan.key}.description`)}</p>
                <ul className="mt-7 flex-1 space-y-3">
                  {Array.from({ length: plan.features }, (_, j) => j + 1).map((j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check
                        className="mt-1 h-5 w-5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-ink">
                        {t(`${plan.key}.features.${j}`)}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={cn(
                    'btn mt-8',
                    plan.highlighted
                      ? 'btn-primary'
                      : 'btn-secondary'
                  )}
                >
                  {t('choosePlan')}
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-md bg-surface p-8 sm:flex-row sm:items-center">
            <p className="text-lg font-medium text-ink">{t('consultation')}</p>
            <Link
              href="/contact"
              className="btn btn-primary shrink-0"
            >
              {t('consultationCta')}
            </Link>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
