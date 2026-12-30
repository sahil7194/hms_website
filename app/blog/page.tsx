import Link from 'next/link';
import { BlogCover } from '@/components/blog/blog-cover';
import { Byline, CategoryTag, PostCard } from '@/components/blog/post-parts';
import { Icon } from '@/components/icon';
import { CATEGORIES, type Post, POSTS } from '@/lib/content/blog';
import { pageMetadata } from '@/lib/metadata';
import { BlogBrowser, type BrowserItem } from './blog-browser';
import { NewsletterForm } from './newsletter-form';

export const metadata = pageMetadata(
  'Clinic management blog: practical guides – AarogyaBuddy',
  '/blog',
  'Practical guides on clinic operations, patient experience, billing and data safety, plus what’s new in AarogyaBuddy.',
);

const CROSS = 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z';

function FeaturedCard({ post }: { post: Post }) {
  return (
    <article className="lift group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white md:flex-row">
      <BlogCover kind={post.cover} className="h-[200px] sm:h-[260px] md:h-auto md:min-h-[380px] md:flex-[1_1_56%]" />
      <div className="flex flex-col justify-center gap-3 p-5 md:flex-[1_1_44%] md:gap-3.5 md:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full bg-sun px-2.5 text-xs font-bold text-navy">
            <Icon name="sparkle" size={13} stroke={2.4} /> Featured
          </span>
          <CategoryTag category={post.category} />
        </div>
        <h2 className="font-display text-[23px] leading-[1.2] font-semibold tracking-[-0.02em] text-balance text-navy md:text-[32px] md:leading-[1.15]">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none after:focus-visible:ring-3 after:focus-visible:ring-primary/40 group-hover:text-primary"
          >
            {post.title}
          </Link>
        </h2>
        <p className="text-[15px] leading-relaxed text-pretty text-muted md:text-base">{post.excerpt}</p>
        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
          <Byline post={post} />
          <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary">
            Read article <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}

const toItem = (post: Post, card: React.ReactNode): BrowserItem => ({
  slug: post.slug,
  category: post.category,
  haystack: `${post.title} ${post.excerpt} ${post.category}`.toLowerCase(),
  card,
});

export default function BlogPage() {
  const featuredPost = POSTS.find((p) => p.featured) ?? null;
  const rest = POSTS.filter((p) => p !== featuredPost);

  return (
    <>
      <section className="relative overflow-clip bg-bg bg-dots">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <svg viewBox="0 0 720 720" className="absolute -top-[140px] -right-[130px] size-[260px] md:-top-[300px] md:-right-[200px] md:size-[620px]">
            <circle cx="360" cy="360" r="300" fill="none" className="stroke-primary-soft" strokeWidth="56" />
            <path d="M60 360a300 300 0 0 1 300-300" fill="none" className="stroke-primary" strokeWidth="56" strokeLinecap="round" />
            <circle cx="360" cy="360" r="220" fill="none" className="stroke-sun" strokeWidth="10" strokeDasharray="4 22" strokeLinecap="round" />
          </svg>
          <svg viewBox="0 0 24 24" className="absolute top-[90px] right-[30%] hidden size-10 animate-float lg:block">
            <path d={CROSS} className="fill-brand-light" />
          </svg>
          <svg viewBox="0 0 240 150" className="absolute top-[120px] right-[7%] hidden w-[240px] lg:block">
            <rect x="20" y="20" width="150" height="110" rx="14" className="fill-white stroke-navy" strokeWidth="3" transform="rotate(-6 95 75)" />
            <rect x="60" y="30" width="150" height="110" rx="14" className="fill-white stroke-navy" strokeWidth="3" />
            <rect x="76" y="46" width="118" height="44" rx="8" className="fill-primary-soft" />
            <rect x="76" y="100" width="90" height="7" rx="3.5" className="fill-navy" />
            <rect x="76" y="114" width="64" height="6" rx="3" className="fill-slate-400" />
            <g className="animate-float [animation-delay:-2s]">
              <circle cx="210" cy="34" r="16" className="fill-sun" />
              <path d="M203 34h14M210 27v14" className="stroke-navy" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>
        </div>
        <div className="relative mx-auto flex max-w-[1200px] flex-col gap-4 px-5 pt-10 pb-9 md:gap-5 md:px-6 md:pt-[72px] md:pb-14">
          <p className="eyebrow mb-0!">AarogyaBuddy blog</p>
          <h1 className="max-w-[780px] font-display text-[36px] leading-[1.08] font-bold tracking-[-0.025em] text-balance text-navy md:text-[56px]">
            Practical ideas for <span className="text-primary">running a calmer clinic.</span>
          </h1>
          <p className="max-w-[560px] text-base leading-relaxed text-pretty text-muted md:text-lg">
            Guides on clinic operations, patient experience, billing and data safety, plus what’s new in AarogyaBuddy.
          </p>
        </div>
      </section>

      <BlogBrowser
        categories={CATEGORIES}
        featured={featuredPost ? toItem(featuredPost, <FeaturedCard post={featuredPost} />) : null}
        items={rest.map((p) => toItem(p, <PostCard post={p} />))}
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-16 md:px-6 md:pt-20 md:pb-24">
        <section
          aria-labelledby="newsletter-title"
          className="relative flex flex-wrap items-center gap-5 overflow-clip rounded-3xl bg-navy px-[22px] py-7 text-white md:gap-10 md:p-12"
        >
          <svg aria-hidden="true" viewBox="0 0 420 420" className="pointer-events-none absolute -right-[120px] -bottom-[150px] size-[300px]">
            <circle cx="210" cy="210" r="170" fill="none" stroke="#1f4c6e" strokeWidth="40" />
            <path d="M380 210a170 170 0 0 1-170 170" fill="none" className="stroke-brand-light" strokeWidth="40" strokeLinecap="round" />
          </svg>
          <div className="relative flex flex-[1_1_320px] items-start gap-[18px]">
            <span className="inline-flex size-[52px] shrink-0 items-center justify-center rounded-[14px] bg-mint-on-dark/15 text-mint-on-dark">
              <Icon name="mail" size={26} stroke={2} />
            </span>
            <div>
              <h2 id="newsletter-title" className="font-display text-[22px] leading-tight font-semibold md:text-[28px]">
                One useful clinic tip, every two weeks.
              </h2>
              <p className="mt-2 text-[15px] text-primary-soft">No spam. Unsubscribe any time.</p>
            </div>
          </div>
          <div className="relative flex-[1_1_340px]">
            <NewsletterForm />
          </div>
        </section>
      </div>
    </>
  );
}
