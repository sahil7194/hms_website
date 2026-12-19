'use client';

import { useDeferredValue, useState } from 'react';
import { Icon } from '@/components/icon';

export interface BrowserItem {
  slug: string;
  category: string;
  /** Lower-cased title, excerpt and category, for search. */
  haystack: string;
  card: React.ReactNode;
}

interface BlogBrowserProps {
  categories: readonly string[];
  featured: BrowserItem | null;
  items: BrowserItem[];
}

const ALL = 'All';

/**
 * Search box, topic chips and the filtered article grid.
 * The cards are rendered on the server and passed in; this only decides which are shown.
 */
export function BlogBrowser({ categories, featured, items }: BlogBrowserProps) {
  const [topic, setTopic] = useState(ALL);
  const [query, setQuery] = useState('');
  const q = useDeferredValue(query.trim().toLowerCase());

  const matches = (i: BrowserItem) => (topic === ALL || i.category === topic) && (!q || i.haystack.includes(q));
  const showFeatured = featured !== null && !q && matches(featured);
  const visible = items.filter(matches);
  const filtered = topic !== ALL || q !== '';
  // While searching, the featured article joins the grid instead of keeping its large card.
  const list = featured && !showFeatured && matches(featured) ? [featured, ...visible] : visible;
  const total = list.length;

  return (
    <>
      <div className="sticky top-[72px] z-20 border-b border-border bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-5 py-3 md:px-6">
          <div role="group" aria-label="Filter by topic" className="-mx-5 flex min-w-0 flex-[1_1_600px] gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
            {[ALL, ...categories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={topic === c}
                onClick={() => setTopic(c)}
                className={`h-11 shrink-0 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                  topic === c ? 'border-navy bg-navy text-white' : 'border-border bg-white text-slate hover:border-navy'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-[260px]">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <Icon name="search" size={18} className="pointer-events-none absolute top-[13px] left-4 text-muted" />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="h-11 w-full rounded-full border border-border bg-white pr-4 pl-11 text-base text-navy placeholder:text-muted/80 focus:border-primary focus:ring-3 focus:ring-primary/15 focus:outline-none md:text-[15px]"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 pt-8 md:gap-7 md:px-6 md:pt-10">
        {showFeatured && featured.card}
        <div className="mt-2 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-[22px] font-semibold text-navy md:text-[26px]">
            {filtered ? (topic === ALL ? 'Search results' : topic) : 'Latest articles'}
          </h2>
          <p aria-live="polite" className="text-sm text-muted">
            {filtered ? `${total} article${total === 1 ? '' : 's'}` : 'Newest first'}
          </p>
        </div>
        {list.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {list.map((i) => (
              <div key={i.slug} className="flex [&>article]:flex-1">
                {i.card}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-[20px] border border-dashed border-border px-6 py-14 text-center">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <Icon name="search" size={22} />
            </span>
            <p className="font-semibold text-navy">No articles match that yet.</p>
            <button
              type="button"
              onClick={() => {
                setTopic(ALL);
                setQuery('');
              }}
              className="min-h-11 text-sm font-semibold text-primary hover:text-primary-hover"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
