import type { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Section } from '@/components/section';
import { FadeIn } from '@/components/fade-in';
import { PortfolioGrid } from '@/components/portfolio-grid';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta.portfolio' });
  return buildMetadata({
    locale,
    path: '/portfolio',
    title: t('title'),
    description: t('description'),
  });
}

export default function PortfolioPage({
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
          { name: 'Portfolio', path: '/portfolio' },
        ])}
      />
      <PortfolioContent />
    </>
  );
}

function PortfolioContent() {
  const t = useTranslations('portfolio');
  const stats = [
    'statsProjects',
    'statsStructures',
    'statsIndustries',
    'statsSatisfaction',
  ] as const;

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

      <div className="wrap pt-12 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {stats.map((key, i) => (
            <FadeIn key={key} delay={i * 0.08}>
              <div className="border-t border-ink/20 pt-4">
                <p className="text-xl font-medium text-ink sm:text-2xl">
                  {t(key)}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <Section>
        <PortfolioGrid />
      </Section>
    </>
  );
}
