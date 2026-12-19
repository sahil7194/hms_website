'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/icon';
import { Logo } from '@/components/logo';
import { NAV_LINKS, SIGN_IN_URL } from '@/lib/site';

/** Sticky site header: desktop nav, "Sign in" + "Book a demo", and the mobile menu. */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const close = () => setMenuOpen(false);

  // A soft shadow once the page scrolls under the header.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-30 border-b border-border/70 bg-white/90 backdrop-blur transition-shadow duration-300 ${scrolled ? 'shadow-[0_10px_30px_-18px_rgba(23,59,87,0.35)]' : ''}`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center gap-6 px-6 py-3.5">
        <Link href="/" aria-label="AarogyaBuddy home" onClick={close}>
          <Logo size={32} />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 justify-center gap-8 text-[15px] font-medium md:flex">
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(`${l.href}/`));
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`text-slate-600 transition-colors hover:text-navy ${active ? 'font-semibold text-navy' : ''}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:ml-0 md:flex">
          <a href={SIGN_IN_URL} className="inline-flex h-11 items-center px-4 text-[15px] font-semibold text-navy hover:text-primary">
            Sign in
          </a>
          <Link href="/contact" className="btn-pill h-11 bg-navy px-5 text-white hover:bg-navy-deep">
            Book a demo <Icon name="arrowRight" size={16} />
          </Link>
        </div>

        <button
          type="button"
          className="ml-auto inline-flex size-11 items-center justify-center rounded-md text-navy md:hidden"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'x' : 'menu'} size={22} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="site-menu"
            aria-label="Main"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 pt-3 pb-5">
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(`${l.href}/`));
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                onClick={close}
                className={`flex h-11 items-center rounded-md px-3 text-[15px] font-medium text-navy transition-colors hover:bg-bg ${active ? 'bg-primary-soft text-primary-ink' : ''}`}
              >
                {l.label}
              </Link>
            );
          })}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a href={SIGN_IN_URL} onClick={close} className="btn-pill border border-border text-navy">
              Sign in
            </a>
            <Link href="/contact" onClick={close} className="btn-pill bg-navy text-white">
              Book a demo
            </Link>
          </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
