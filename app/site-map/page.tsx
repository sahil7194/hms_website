import Link from 'next/link';
import { CategoryTag } from '@/components/blog/post-parts';
import { Icon } from '@/components/icon';
import { PageHero } from '@/components/site/page-hero';
import { CATEGORIES, formatDate, POSTS } from '@/lib/content/blog';
import { pageMetadata } from '@/lib/metadata';
import { SIGN_IN_URL, SITE_PAGES } from '@/lib/site';

export const metadata = pageMetadata('Sitemap – AarogyaBuddy', '/site-map', 'Every page and article on the AarogyaBuddy website.');

export default function SiteMapPage() {
  const pages = SITE_PAGES.filter((p) => p.href !== '/site-map');
  const topics = CATEGORIES.map((c) => ({ category: c, posts: POSTS.filter((p) => p.category === c) })).filter((t) => t.posts.length > 0);

  return (
    <>
      <PageHero eyebrow="Sitemap" title="Every page, in one place." lead="Find what you’re looking for quickly." />

      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-16 md:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <section aria-labelledby="pages-title">
          <h2 id="pages-title" className="mb-5 font-display text-2xl font-semibold text-navy">
            Pages
          </h2>
          <ul className="flex flex-col divide-y divide-border/70 border-y border-border/70">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="group flex items-center gap-4 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-navy group-hover:text-primary">{p.label}</p>
                    <p className="text-[15px] text-muted">{p.description}</p>
                  </div>
                  <Icon name="chevronRight" size={18} className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              </li>
            ))}
            <li>
              <a href={SIGN_IN_URL} className="group flex items-center gap-4 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-navy group-hover:text-primary">Login</p>
                  <p className="text-[15px] text-muted">Sign in to the AarogyaBuddy app.</p>
                </div>
                <Icon name="chevronRight" size={18} className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="articles-title">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 id="articles-title" className="font-display text-2xl font-semibold text-navy">
              Blog articles
            </h2>
            <Link href="/blog" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-primary-hover">
              All articles <Icon name="arrowRight" size={15} />
            </Link>
          </div>
          <div className="flex flex-col gap-8">
            {topics.map((t) => (
              <div key={t.category}>
                <h3 className="mb-2">
                  <CategoryTag category={t.category} />
                </h3>
                <ul className="flex flex-col">
                  {t.posts.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/blog/${p.slug}`}
                        className="group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-border/70 py-3"
                      >
                        <span className="font-medium text-navy group-hover:text-primary">{p.title}</span>
                        <time dateTime={p.date} className="text-sm text-muted tabular-nums">
                          {formatDate(p.date)}
                        </time>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <p className="mx-auto max-w-[1200px] px-6 pb-16 text-sm text-muted md:pb-20">
        For search engines:{' '}
        <a href="/sitemap.xml" className="font-semibold text-primary hover:text-primary-hover">
          sitemap.xml
        </a>
      </p>
    </>
  );
}
