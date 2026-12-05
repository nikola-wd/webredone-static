import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/app/components/Sections/PageHero';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';
import {
  buildPageMetadata,
  SchemaGraph,
  type PageSeo,
} from '@/app/lib/seo';
import {
  getServiceDetail,
  serviceDetails,
  type ServiceDetail,
} from '@/app/data/services/serviceDetails';

interface Props {
  params: Promise<{ slug: string }>;
}

// Live service pages emit NO meta description (Yoast leaves it empty),
// so for exact parity none is emitted here either.
function serviceSeo(service: ServiceDetail): PageSeo {
  return {
    path: `/services/${service.slug}/`,
    title: service.title,
    ogTitle: service.heading,
    ogType: 'article',
    datePublished: service.datePublished,
    dateModified: service.dateModified,
    breadcrumbs: [
      { name: 'Home', item: 'https://webredone.com/' },
      { name: 'Services', item: 'https://webredone.com/services/' },
      { name: service.heading },
    ],
  };
}

export function generateStaticParams() {
  return serviceDetails.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) {
    return {
      title: 'Not Found',
      description: 'The page you are looking for does not exist.',
    };
  }
  return buildPageMetadata(serviceSeo(service));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) notFound();

  // Avoid an h1/h2 echo (e.g. "Web Animation" / "WEB ANIMATION"): when the
  // statement just repeats the page title, lead with the supporting line.
  const dupTitle =
    service.statement.trim().toLowerCase() ===
    service.heading.trim().toLowerCase();
  const lead = dupTitle ? service.subStatement : service.statement;

  return (
    <main className="main-content bg-white">
      <SchemaGraph {...serviceSeo(service)} />
      <PageHero
        title={service.heading}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services/' },
          { name: service.heading, href: `/services/${service.slug}/` },
        ]}
      />

      {/* Overview */}
      <section className="bg-white py-[80px] md:py-[110px] xl:py-[130px]">
        <div className="container grid items-start gap-[50px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-[70px]">
          {/* Text */}
          <div data-reveal="left">
            <h2 className="mb-6 text-[32px] leading-[1.05] text-brand md:text-[40px] xl:text-[46px]">
              {lead}
            </h2>
            {!dupTitle && (
              <p className="mb-9 text-[19px] font-semibold leading-[1.4] text-secondary md:text-[22px]">
                {service.subStatement}
              </p>
            )}
            <div className="space-y-5">
              {service.paragraphs.map(p => (
                <p
                  key={p.slice(0, 40)}
                  className="text-[16px] leading-[1.65] text-[color:var(--muted)] lg:text-[18px]"
                >
                  {p}
                </p>
              ))}
            </div>
            {service.ctaLine && (
              <p className="mt-8 text-[17px] font-semibold text-brand">
                {service.ctaLine.pre}
                <Link
                  href={service.ctaLine.href}
                  className="text-secondary underline decoration-secondary/40 underline-offset-4 transition hover:text-brand hover:decoration-brand"
                >
                  {service.ctaLine.link}
                </Link>
              </p>
            )}
          </div>

          {/* Sticky visual + capabilities */}
          <aside className="lg:sticky lg:top-28" data-reveal="right">
            {/* Single site-wide service-image ratio: 3:2 (1536x1024). */}
            <div className="relative aspect-[3/2] overflow-hidden rounded-[22px] shadow-lift">
              <Image
                src={service.heroImage.src}
                alt={service.heroImage.alt}
                fill
                sizes="(min-width: 1250px) 45vw, 100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand/40 via-transparent to-transparent" />
            </div>

            <div className="mt-6 rounded-[22px] border border-black/[0.06] bg-mist/70 p-7 shadow-soft md:p-8">
              <span className="eyebrow mb-6">What we cover</span>
              <ul className="flex flex-col gap-3">
                {service.features.map(f => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-secondary to-blue-bright text-[11px] font-bold text-white">
                      ✓
                    </span>
                    <span className="text-[16px] font-medium leading-[1.4] text-brand">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Gallery */}
      {service.gallery.length > 0 && (
        <section className="bg-mist py-[80px] md:py-[110px]">
          <div className="container">
            <div
              className={`grid gap-7 ${
                service.gallery.length > 1 ? 'sm:grid-cols-2' : 'max-w-[1000px] mx-auto'
              }`}
            >
              {service.gallery.map(img => (
                <div
                  key={img.src}
                  data-reveal
                  className="overflow-hidden rounded-[18px] bg-white shadow-soft"
                >
                  {img.src.endsWith('.webm') ? (
                    <video
                      src={img.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={img.alt}
                      className="h-auto w-full"
                    />
                  ) : (
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={1000}
                      height={640}
                      sizes="(min-width: 720px) 50vw, 100vw"
                      className="h-auto w-full"
                      unoptimized={img.src.endsWith('.gif')}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA />
    </main>
  );
}
