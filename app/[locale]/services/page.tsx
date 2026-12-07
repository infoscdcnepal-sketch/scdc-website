import type { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Section } from '@/components/section';
import { FadeIn } from '@/components/fade-in';
import { ServiceCard } from '@/components/service-card';
import { AutomationCard } from '@/components/automation-card';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta.services' });
  return buildMetadata({
    locale,
    path: '/services',
    title: t('title'),
    description: t('description'),
  });
}

export default function ServicesPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  return <ServicesContent locale={locale} />;
}

function ServicesContent({ locale }: { locale: string }) {
  const t = useTranslations('services');

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: 'Home', path: '' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <FadeIn>
            <h1 className="t-h1-page max-w-4xl">
              {t('indexTitle')}
            </h1>
            <p className="t-lead mt-5 max-w-2xl">{t('indexSubtitle')}</p>
          </FadeIn>
        </div>
      </section>
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          <FadeIn delay={0}>
            <ServiceCard service="shopDrawings" />
          </FadeIn>
          <FadeIn delay={0.1}>
            <ServiceCard service="structuralDrawings" />
          </FadeIn>
          <FadeIn delay={0.2}>
            <ServiceCard service="bimSupport" />
          </FadeIn>
        </div>
        <div className="mt-6">
          <AutomationCard />
        </div>
      </Section>
    </>
  );
}
