import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { site } from '@/lib/site';

export function Footer() {
  const t = useTranslations('footer');
  const tc = useTranslations('common');

  const columns = [
    {
      title: t('servicesTitle'),
      links: [
        { label: t('links.shopDrawings'), href: '/services/shop-drawings' },
        { label: t('links.structuralDrawings'), href: '/services/structural-drawings' },
        { label: t('links.bimSupport'), href: '/services/bim-support' },
        { label: t('links.automation'), href: '/services/automation' },
      ],
    },
    {
      title: t('companyTitle'),
      links: [
        { label: t('links.about'), href: '/about' },
        { label: t('links.whyScdc'), href: '/why-scdc' },
        { label: t('links.portfolio'), href: '/portfolio' },
      ],
    },
    {
      title: t('resourcesTitle'),
      links: [
        { label: t('links.plans'), href: '/service-plan' },
        { label: t('links.workflow'), href: '/service-flowchart' },
      ],
    },
  ];

  const linkClass = 'text-white/70 transition-colors hover:text-white';

  return (
    <footer className="border-t border-white/10 bg-navy-deep text-white">
      <div className="wrap py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-3">
            <p className="text-2xl font-medium tracking-tight">
              SCDC <span className="text-white/60">{tc('engineeringFirm')}</span>
            </p>
            <p className="mt-4 max-w-sm text-white/70">{t('tagline')}</p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="lg:col-span-2">
              <h3 className="text-sm font-medium text-white">{column.title}</h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-medium text-white">{t('contactTitle')}</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.url} className={linkClass}>
                  www.scdc.com.np
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-sm text-white/60">{t('rights')}</p>
        </div>
      </div>
    </footer>
  );
}
