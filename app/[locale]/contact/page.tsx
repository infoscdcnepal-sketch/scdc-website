import type { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Mail, Globe, MapPin, Clock } from 'lucide-react';
import { Section } from '@/components/section';
import { FadeIn } from '@/components/fade-in';
import { ContactForm } from '@/components/contact-form';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta.contact' });
  return buildMetadata({
    locale,
    path: '/contact',
    title: t('title'),
    description: t('description'),
  });
}

export default function ContactPage({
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
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <ContactContent />
    </>
  );
}

function ContactContent() {
  const t = useTranslations('contact');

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
        <div className="grid items-start gap-12 lg:grid-cols-3">
          {/* Form */}
          <FadeIn className="lg:col-span-2">
            <div className="rounded-md bg-white p-8 border border-line sm:p-10">
              <ContactForm />
            </div>
          </FadeIn>

          {/* Details card */}
          <FadeIn delay={0.15}>
            <aside className="rounded-md bg-navy-deep p-8 text-white">
              <h2 className="text-2xl text-white">
                {t('detailsTitle')}
              </h2>
              <ul className="mt-7 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white/90">{t('emailLabel')}</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-white/70 transition-colors hover:text-teal"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white/90">{t('websiteLabel')}</p>
                    <a
                      href={site.url}
                      className="text-white/70 transition-colors hover:text-teal"
                    >
                      www.scdc.com.np
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white/90">{t('locationLabel')}</p>
                    <p className="text-white/70">{t('locationValue')}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 rounded bg-white/10 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <p className="text-white/85">{t('responsepromise')}</p>
                </li>
              </ul>
            </aside>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
