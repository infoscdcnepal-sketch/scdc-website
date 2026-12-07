import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/navigation';

export type ServiceKey = 'structuralDrawings' | 'shopDrawings' | 'bimSupport';

const config: Record<ServiceKey, { href: string; image: string; imageW: number; imageH: number }> = {
  structuralDrawings: {
    href: '/services/structural-drawings',
    image: '/structural-drawing-sample.png',
    imageW: 1122,
    imageH: 791,
  },
  shopDrawings: {
    href: '/services/shop-drawings',
    image: '/shop-drawing-sample.png',
    imageW: 2132,
    imageH: 1503,
  },
  bimSupport: {
    href: '/services/bim-support',
    image: '/bim-model.png',
    imageW: 2132,
    imageH: 1503,
  },
};

export function ServiceCard({ service }: { service: ServiceKey }) {
  const t = useTranslations('services');
  const tc = useTranslations('common');
  const { href, image, imageW, imageH } = config[service];

  return (
    <Link href={href} className="card group flex h-full flex-col overflow-hidden">
      <div className="aspect-[4/3] overflow-hidden border-b border-line bg-surface">
        <Image
          src={image}
          alt={t(`${service}.imageAlt`)}
          width={imageW}
          height={imageH}
          sizes="(min-width: 1024px) 400px, 100vw"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-8">
        <h3 className="text-xl">{t(`${service}.title`)}</h3>
        <p className="mt-3 flex-1 text-ink-muted">{t(`${service}.description`)}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-medium text-accent">
          {tc('learnMore')}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
