import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import {
  getMessages,
  getTranslations,
  unstable_setRequestLocale,
} from 'next-intl/server';
import { IBM_Plex_Sans, IBM_Plex_Sans_JP } from 'next/font/google';
import { locales, type Locale } from '@/i18n';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { JsonLd, organizationSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import '../globals.css';

// One family for the whole site: IBM Plex Sans, with its Japanese companion.
const plex = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex',
  display: 'swap',
});

const plexJp = IBM_Plex_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-jp',
  display: 'swap',
  preload: false,
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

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

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as Locale)) notFound();
  unstable_setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${plex.variable} ${plexJp.variable}`}>
      <body>
        <JsonLd data={organizationSchema()} />
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
