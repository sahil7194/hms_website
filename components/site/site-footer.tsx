import { cacheLife } from 'next/cache';
import Link from 'next/link';
import { Logo } from '@/components/logo';
import { CONTACT_EMAIL } from '@/lib/site';

/** The year is read when the page is prerendered and cached with the static shell, refreshed daily. */
async function CopyrightYear() {
  'use cache';
  cacheLife('days');
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-[15px] text-navy-soft">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-6 pt-16 pb-8">
        <div className="min-w-0 flex-[2_1_300px]">
          <Logo tone="dark" size={32} />
          <p className="mt-3.5 max-w-xs">Your Complete Healthcare Partner.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2.5 inline-flex items-center transition-colors hover:text-white max-md:min-h-11">{CONTACT_EMAIL}</a>
        </div>
        <nav aria-label="Company" className="flex flex-[1_1_160px] flex-col items-start gap-2.5 max-md:gap-0">
          <p className="mb-1 font-semibold text-white">Company</p>
          <Link href="/about" className="inline-flex items-center transition-colors hover:text-white max-md:min-h-11">About us</Link>
          <Link href="/pricing" className="inline-flex items-center transition-colors hover:text-white max-md:min-h-11">Pricing</Link>
          <Link href="/waitlist" className="inline-flex items-center transition-colors hover:text-white max-md:min-h-11">Join the waitlist</Link>
          <Link href="/contact" className="inline-flex items-center transition-colors hover:text-white max-md:min-h-11">Contact us</Link>
        </nav>
        <nav aria-label="Resources" className="flex flex-[1_1_160px] flex-col items-start gap-2.5 max-md:gap-0">
          <p className="mb-1 font-semibold text-white">Resources</p>
          <Link href="/clinic-queue-management-software" className="inline-flex items-center transition-colors hover:text-white max-md:min-h-11">Clinic queue management</Link>
          <Link href="/clinic-software-price-india" className="inline-flex items-center transition-colors hover:text-white max-md:min-h-11">Clinic software prices</Link>
          <Link href="/blog" className="inline-flex items-center transition-colors hover:text-white max-md:min-h-11">Blog</Link>
          <Link href="/site-map" className="inline-flex items-center transition-colors hover:text-white max-md:min-h-11">Sitemap</Link>
        </nav>
        <nav aria-label="Legal" className="flex flex-[1_1_160px] flex-col items-start gap-2.5 max-md:gap-0">
          <p className="mb-1 font-semibold text-white">Legal</p>
          <Link href="/privacy" className="inline-flex items-center transition-colors hover:text-white max-md:min-h-11">Privacy policy</Link>
        </nav>
      </div>
      <div className="mx-auto max-w-[1200px] border-t border-white/10 px-6 pt-5 pb-8 text-sm">
        © <CopyrightYear /> AarogyaBuddy. All rights reserved.
      </div>
    </footer>
  );
}
