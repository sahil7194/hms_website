import Link from 'next/link';
import { Logo } from '@/components/logo';
import { type Category, formatDate, type Post, readMinutes } from '@/lib/content/blog';
import { BlogCover } from './blog-cover';

const TAG_STYLE: Record<Category, string> = {
  'Clinic operations': 'bg-primary-soft text-primary-ink',
  'Patient experience': 'bg-sun-soft text-sun-ink',
  'Billing & GST': 'bg-[#eef3f8] text-navy',
  'Data & privacy': 'bg-[#fce9e6] text-[#9a3412]',
  'Product updates': 'bg-navy text-white',
};

export function CategoryTag({ category }: { category: Category }) {
  return (
    <span className={`inline-flex h-[26px] items-center rounded-full px-2.5 text-xs font-semibold ${TAG_STYLE[category]}`}>{category}</span>
  );
}

export function PostMeta({ post, className = '' }: { post: Post; className?: string }) {
  return (
    <p className={`flex items-center gap-2 text-[13px] text-muted ${className}`}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true" className="size-[3px] rounded-full bg-slate-400" />
      <span>{readMinutes(post)} min read</span>
    </p>
  );
}

/** The team avatar, name and post meta. */
export function Byline({ post, size = 36 }: { post: Post; size?: number }) {
  return (
    <div className="flex items-center gap-2.5 text-left">
      <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-primary-soft" style={{ width: size, height: size }}>
        <Logo size={Math.round(size * 0.5)} wordmark={false} />
      </span>
      <div>
        <p className="text-sm font-semibold text-navy">AarogyaBuddy team</p>
        <PostMeta post={post} />
      </div>
    </div>
  );
}

/** Article card: the whole card is one link, named by the title. */
export function PostCard({ post, compact = false }: { post: Post; compact?: boolean }) {
  return (
    <article className="lift group relative flex flex-col overflow-hidden rounded-[20px] border border-border bg-white">
      <BlogCover kind={post.cover} className={compact ? 'h-[150px] md:h-[170px]' : 'h-[170px] md:h-[200px]'} />
      <div className="flex flex-1 flex-col gap-2.5 px-5 pt-[18px] pb-[22px] md:px-6 md:pt-[22px] md:pb-[26px]">
        <div>
          <CategoryTag category={post.category} />
        </div>
        <h3 className="font-display text-[19px] leading-snug font-semibold text-balance text-navy md:text-xl">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:rounded-[20px] focus-visible:outline-none after:focus-visible:ring-3 after:focus-visible:ring-primary/40 group-hover:text-primary"
          >
            {post.title}
          </Link>
        </h3>
        {!compact && <p className="flex-1 text-[15px] leading-relaxed text-pretty text-muted">{post.excerpt}</p>}
        <PostMeta post={post} />
      </div>
    </article>
  );
}
