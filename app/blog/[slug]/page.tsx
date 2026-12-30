import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ReadingProgress, ShareButtons, TableOfContents } from '@/components/blog/article-client';
import { BlogCover, COVER_ALT } from '@/components/blog/blog-cover';
import { Byline, CategoryTag, PostCard } from '@/components/blog/post-parts';
import { Icon } from '@/components/icon';
import { Logo } from '@/components/logo';
import { JsonLd } from '@/components/site/json-ld';
import { RichText } from '@/components/site/rich-text';
import { type Block, getPost, POSTS, type Post, relatedPosts, tocOf, wordCount } from '@/lib/content/blog';
import { pageMetadata } from '@/lib/metadata';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const title = post.title.includes(SITE_NAME) ? post.title : `${post.title} – ${SITE_NAME}`;
  const base = pageMetadata(title, `/blog/${post.slug}`, post.excerpt);
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'article', publishedTime: post.date, section: post.category, tags: post.tags },
  };
}

const BAR_COLOURS = ['bg-primary', 'bg-brand-light', 'bg-sun', 'bg-navy'];
const CROSS = 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z';

/** One article block, styled for long reading. */
function ArticleBlock({ block, index }: { block: Block; index: number }) {
  switch (block.type) {
    case 'p':
      return index === 0 ? (
        <p className="mb-6 text-lg leading-[1.7] text-pretty text-navy md:text-[19px]">
          <RichText text={block.text} />
        </p>
      ) : (
        <p className="mb-[18px] text-pretty">
          <RichText text={block.text} />
        </p>
      );
    case 'h2':
      return null; // rendered by the caller, which numbers them
    case 'tip':
      return (
        <aside className="my-2 mb-6 flex gap-3.5 rounded-2xl border border-[#f7dfa6] bg-sun-soft px-5 py-[18px] text-base leading-relaxed">
          <Icon name="bulb" size={22} stroke={2} className="mt-0.5 text-sun-shade" />
          <div>
            <p className="mb-1 font-semibold text-sun-ink">{block.title}</p>
            <p>{block.text}</p>
          </div>
        </aside>
      );
    case 'note':
      return (
        <aside className="my-2 mb-6 flex gap-3.5 rounded-2xl border border-border bg-bg px-5 py-4 text-[15px] leading-relaxed text-slate">
          <Icon name="info" size={20} stroke={2} className="mt-0.5 text-navy-muted" />
          <p>{block.text}</p>
        </aside>
      );
    case 'checklist':
      return (
        <ul className="mb-6 flex flex-col gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[3px] inline-flex size-[22px] shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <Icon name="check" size={13} stroke={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <figure className="my-2 mb-7 rounded-r-2xl border-l-4 border-primary bg-mint-pale px-5 py-[18px] md:px-7 md:py-6">
          <blockquote className="font-display text-lg leading-[1.45] font-semibold text-balance text-navy md:text-[21px]">{block.text}</blockquote>
        </figure>
      );
    case 'bars': {
      const total = block.parts.reduce((s, p) => s + p.value, 0);
      return (
        <figure className="my-1 mb-7 rounded-[18px] border border-border bg-bg p-[18px] md:px-6 md:py-[22px]">
          <figcaption className="mb-3.5 text-sm font-semibold text-navy">{block.caption}</figcaption>
          <div className="flex h-3.5 overflow-hidden rounded-full" role="img" aria-label={block.parts.map((p) => `${p.label} ${Math.round((p.value / total) * 100)}%`).join(', ')}>
            {block.parts.map((p, i) => (
              <span key={p.label} className={BAR_COLOURS[i % 4]} style={{ width: `${(p.value / total) * 100}%` }} />
            ))}
          </div>
          <ul className="mt-3.5 grid gap-x-3.5 gap-y-2 text-[13px] text-slate sm:grid-cols-2 md:grid-cols-4">
            {block.parts.map((p, i) => (
              <li key={p.label} className="flex items-center gap-2">
                <span aria-hidden="true" className={`size-2.5 rounded-[3px] ${BAR_COLOURS[i % 4]}`} />
                {p.label} <span className="text-muted tabular-nums">{Math.round((p.value / total) * 100)}%</span>
              </li>
            ))}
          </ul>
        </figure>
      );
    }
  }
}

/** Step number for each h2 (by block index); a closing wrap-up section after 3+ steps stays unnumbered. */
function stepNumbers(post: Post) {
  const h2s = post.body.flatMap((b, i) => (b.type === 'h2' ? [i] : []));
  const steps = h2s.length > 3 ? h2s.slice(0, -1) : h2s;
  return new Map(steps.map((i, n) => [i, n + 1]));
}

function ArticleBody({ post }: { post: Post }) {
  const steps = stepNumbers(post);
  return (
    <div className="text-[16.5px] leading-[1.75] text-slate md:text-[17px]">
      {post.body.map((b, i) => {
        if (b.type !== 'h2') return <ArticleBlock key={i} block={b} index={i} />;
        const n = steps.get(i);
        return (
          <h2
            key={b.id}
            id={b.id}
            className="mt-11 mb-3.5 flex scroll-mt-28 items-start gap-3 font-display text-[22px] leading-tight font-semibold text-balance text-navy md:text-[26px]"
          >
            {n !== undefined && (
              <span className="mt-0.5 inline-flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-primary-soft text-base text-primary">
                {n}
              </span>
            )}
            <span>{b.text}</span>
          </h2>
        );
      })}
    </div>
  );
}

/** Everything that depends on the URL's slug; streamed inside Suspense so the page shell can be shared. */
async function PostContent({ params }: { params: PageProps<'/blog/[slug]'>['params'] }) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const toc = tocOf(post);
  const related = relatedPosts(post);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    articleSection: post.category,
    wordCount: wordCount(post),
    author: { '@type': 'Organization', name: `${SITE_NAME} team`, url: `${SITE_URL}/about` },
    publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` } },
    image: `${SITE_URL}/og-image.png`,
    mainEntityOfPage: url,
  };
  // The path Google shows above the result: Home › Blog › article.
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbLd} />
      <ReadingProgress targetId="article" />

      <section className="relative overflow-clip bg-bg bg-dots px-5 pt-8 pb-[120px] md:px-6 md:pt-12 md:pb-[190px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <svg viewBox="0 0 720 720" className="absolute -top-[280px] -left-[220px] hidden size-[520px] md:block">
            <circle cx="360" cy="360" r="300" fill="none" className="stroke-primary-soft" strokeWidth="56" />
            <path d="M660 360a300 300 0 0 1-300 300" fill="none" className="stroke-primary" strokeWidth="56" strokeLinecap="round" />
          </svg>
          <svg viewBox="0 0 24 24" className="absolute top-[70px] right-[14%] hidden size-[34px] animate-float md:block">
            <path d={CROSS} className="fill-sun" />
          </svg>
        </div>
        <div className="relative mx-auto flex max-w-[820px] flex-col items-start gap-3.5 md:items-center md:gap-[18px] md:text-center">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-muted">
              <li>
                <Link href="/blog" className="inline-flex min-h-11 items-center font-semibold text-primary hover:text-primary-hover md:min-h-0">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{post.category}</li>
            </ol>
          </nav>
          <h1 className="font-display text-[30px] leading-[1.15] font-bold tracking-[-0.02em] text-balance text-navy md:text-[50px] md:leading-[1.1] md:tracking-[-0.025em]">
            {post.title}
          </h1>
          <p className="max-w-[680px] text-base leading-relaxed text-pretty text-muted md:text-[19px]">{post.excerpt}</p>
          <div className="mt-1 w-full border-y border-border py-3 md:w-auto md:border-0 md:py-0">
            <Byline post={post} size={40} />
          </div>
        </div>
      </section>

      <div className="relative mx-auto -mt-[100px] max-w-[1100px] px-5 md:-mt-[150px] md:px-6">
        <BlogCover kind={post.cover} label={COVER_ALT[post.cover]} fit="meet" className="h-[210px] rounded-[18px] shadow-[0_40px_80px_-40px_rgb(23_59_87/0.35)] sm:h-[320px] md:h-[440px] md:rounded-[28px]" />
      </div>

      <div className="mx-auto grid max-w-[1100px] gap-x-[72px] px-5 pt-6 md:px-6 lg:grid-cols-[minmax(0,1fr)_260px]">
        <details className="mb-2 rounded-[14px] border border-border px-4 lg:hidden">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between font-semibold text-navy">
            On this page <Icon name="chevronDown" size={18} />
          </summary>
          <div className="pb-3">
            <TableOfContents items={toc} />
          </div>
        </details>

        <article id="article" className="max-w-[720px] pt-4">
          <ArticleBody post={post} />
          <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <CategoryTag key={t} category={t} />
              ))}
            </div>
            <div className="lg:hidden">
              <p className="mb-2 text-sm font-semibold text-navy">Share this article</p>
              <ShareButtons url={url} title={post.title} />
            </div>
          </div>
        </article>

        <aside className="hidden pt-11 lg:block">
          <div className="sticky top-[104px] flex flex-col gap-7">
            <nav aria-label="On this page">
              <p className="mb-2.5 text-xs font-bold tracking-[0.09em] text-muted uppercase">On this page</p>
              <TableOfContents items={toc} />
            </nav>
            <div>
              <p className="mb-2.5 text-xs font-bold tracking-[0.09em] text-muted uppercase">Share</p>
              <ShareButtons url={url} title={post.title} />
            </div>
            <div className="flex flex-col gap-2.5 rounded-[18px] bg-mint-pale p-5">
              <Icon name="queue" size={32} stroke={2} className="text-primary" />
              <p className="font-display text-base leading-snug font-semibold text-navy">See AarogyaBuddy in your clinic</p>
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover">
                Book a demo <Icon name="arrowRight" size={14} />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <div className="mx-auto flex max-w-[1100px] flex-col gap-10 px-5 pt-10 md:gap-14 md:px-6 md:pt-12">
        <div className="flex max-w-[720px] items-start gap-[18px] rounded-[20px] border border-border bg-white p-5 md:px-7 md:py-6">
          <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-primary-soft">
            <Logo size={28} wordmark={false} />
          </span>
          <div>
            <p className="text-[13px] text-muted">Written by</p>
            <p className="mt-0.5 font-display text-lg font-semibold text-navy">AarogyaBuddy team</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
              We build software for clinics and hospitals, and write about what we learn from the front desks and doctors who use it.
            </p>
          </div>
        </div>
        <section aria-labelledby="related-title">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 id="related-title" className="font-display text-[22px] font-semibold text-navy md:text-[26px]">
              Keep reading
            </h2>
            <Link href="/blog" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-primary-hover">
              All articles <Icon name="arrowRight" size={15} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} compact />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

/** Placeholder with the post's layout, shown only while a client navigation streams the article in. */
function PostSkeleton() {
  const line = 'h-4 rounded-full bg-border/70';
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="bg-bg px-5 pt-8 pb-[120px] md:px-6 md:pt-12 md:pb-[190px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-start gap-4 md:items-center">
          <div className="h-4 w-40 rounded-full bg-border" />
          <div className="h-9 w-full max-w-[640px] rounded-xl bg-border md:h-12" />
          <div className="h-9 w-2/3 max-w-[480px] rounded-xl bg-border md:h-12" />
          <div className={`${line} w-full max-w-[600px]`} />
        </div>
      </div>
      <div className="relative mx-auto -mt-[100px] max-w-[1100px] px-5 md:-mt-[150px] md:px-6">
        <div className="h-[210px] rounded-[18px] bg-mint-pale sm:h-[320px] md:h-[440px] md:rounded-[28px]" />
      </div>
      <div className="mx-auto flex max-w-[1100px] flex-col gap-3 px-5 pt-10 md:px-6">
        {[100, 95, 98, 70, 0, 92, 96, 60].map((w, i) => (w ? <div key={i} className={line} style={{ width: `min(${w}%, ${w * 7.2}px)` }} /> : <div key={i} className="h-6" />))}
      </div>
    </div>
  );
}

export default function BlogPostPage({ params }: PageProps<'/blog/[slug]'>) {
  return (
    <>
      <Suspense fallback={<PostSkeleton />}>
        <PostContent params={params} />
      </Suspense>
      <div className="mx-auto max-w-[1100px] px-5 pt-10 pb-16 md:px-6 md:pt-14 md:pb-24">
        <section aria-labelledby="cta-title" className="relative flex flex-wrap items-center justify-between gap-5 overflow-clip rounded-3xl bg-navy px-[22px] py-[26px] md:px-10 md:py-9">
          <svg aria-hidden="true" viewBox="0 0 420 420" className="pointer-events-none absolute -top-[110px] -right-[90px] size-[260px]">
            <circle cx="210" cy="210" r="170" fill="none" stroke="#1f4c6e" strokeWidth="40" />
            <path d="M40 210a170 170 0 0 1 170-170" fill="none" className="stroke-sun" strokeWidth="40" strokeLinecap="round" />
          </svg>
          <div className="relative flex-[1_1_300px]">
            <h2 id="cta-title" className="font-display text-[22px] leading-tight font-semibold text-white md:text-[26px]">
              See the live queue in your own clinic.
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-primary-soft">A short walkthrough built around your workflow.</p>
          </div>
          <Link href="/contact" className="btn-pill relative h-[50px] w-full bg-sun font-bold text-navy hover:bg-sun-shade sm:w-auto">
            Book a free demo <Icon name="arrowRight" size={16} />
          </Link>
        </section>
      </div>
    </>
  );
}
