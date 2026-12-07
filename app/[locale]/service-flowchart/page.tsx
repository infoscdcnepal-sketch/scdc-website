import type { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Section } from '@/components/section';
import { FadeIn } from '@/components/fade-in';
import { WorkflowStep } from '@/components/workflow-step';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta.workflow' });
  return buildMetadata({
    locale,
    path: '/service-flowchart',
    title: t('title'),
    description: t('description'),
  });
}

export default function WorkflowPage({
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
          { name: 'Workflow', path: '/service-flowchart' },
        ])}
      />
      <WorkflowContent />
    </>
  );
}

function WorkflowContent() {
  const t = useTranslations('workflow');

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
        <ol className="max-w-3xl border-t border-line">
          {Array.from({ length: 9 }, (_, i) => i + 1).map((i) => (
            <WorkflowStep key={i} index={i} isLast={i === 9} />
          ))}
        </ol>
      </Section>
    </>
  );
}
