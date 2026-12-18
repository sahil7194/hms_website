import { cacheLife } from 'next/cache';
import Link from 'next/link';
import { Logo } from '@/components/logo';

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
        </div>
        <nav aria-label="Company" className="flex flex-[1_1_160px] flex-col gap-2.5">
          <p className="mb-1 font-semibold text-white">Company</p>
          <Link href="/about" className="hover:text-white">About us</Link>
          <Link href="/pricing" className="hover:text-white">Pricing</Link>
          <Link href="/contact" className="hover:text-white">Contact us</Link>
        </nav>
        <nav aria-label="Legal" className="flex flex-[1_1_160px] flex-col gap-2.5">
          <p className="mb-1 font-semibold text-white">Legal</p>
          <Link href="/privacy" className="hover:text-white">Privacy policy</Link>
        </nav>
      </div>
      <div className="mx-auto max-w-[1200px] border-t border-white/10 px-6 pt-5 pb-8 text-sm">
        © <CopyrightYear /> AarogyaBuddy. All rights reserved.
      </div>
    </footer>
  );
}
