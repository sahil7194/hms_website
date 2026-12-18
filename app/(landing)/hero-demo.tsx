'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/components/icon';
import { DEMO_NAV, DEMO_ROWS, DEMO_TICK_MS, demoStats, demoToken } from './content';

/** Live product demo (illustrative): stats and the queue token tick every 2.6s unless the visitor prefers reduced motion. */
export function HeroDemo() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setTick((t) => t + 1), DEMO_TICK_MS);
    return () => clearInterval(timer);
  }, []);

  const stats = demoStats(tick);
  const token = demoToken(tick);

  return (
      <div className="relative pt-6 pb-9" role="img" aria-label="Animated preview of the AarogyaBuddy clinic dashboard: an appointment is booked and the queue moves on">
        <div data-reveal="2" className="overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_50px_90px_-30px_rgba(23,59,87,0.35),0_14px_28px_-10px_rgba(23,59,87,0.12)]" aria-hidden="true">
          <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
            <span className="size-2.5 rounded-full bg-sun"></span><span className="size-2.5 rounded-full bg-mint-on-dark"></span><span className="size-2.5 rounded-full bg-slate-300"></span>
            <span className="ml-3.5 hidden h-[26px] max-w-[300px] flex-1 items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 text-xs text-muted sm:inline-flex">
              <Icon name="lock" size={12} />app.aarogyabuddy.com/dashboard
            </span>
          </div>
          <div className="flex min-h-[400px]">
            <div className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-slate-100 py-3.5 sm:flex">
              {DEMO_NAV.map((n, i) => (
                <span key={n} className={`inline-flex size-9 items-center justify-center rounded-[10px] ${i === 0 ? 'bg-primary-soft text-primary' : 'text-muted'}`}>
                  <Icon name={n} />
                </span>
              ))}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-3.5 bg-bg p-[18px]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-[17px] font-semibold text-navy">Good morning, Doctor</p>
                  <p className="text-xs text-muted">Here’s your clinic today</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-ink">
                  <span className="size-2 animate-live-pulse rounded-full bg-brand-light"></span>Live
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl border border-slate-100 bg-white p-3">
                    <p className="text-[11px] text-muted">{s.label}</p>
                    <div className="flex items-end justify-between">
                      <span className={`font-display text-2xl font-bold tabular-nums ${s.accent ? 'text-primary' : 'text-navy'}`}>{s.value}</span>
                      <span className="spark">
                        {s.bars.map((b, i) => (
                          <i key={i} style={{ height: `${b}%`, animationDelay: `${i * 0.3}s` }}></i>
                        ))}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-stretch gap-3">
                <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-slate-100 bg-white">
                  <div className="flex justify-between px-3 py-2.5 text-xs"><span className="font-semibold text-navy">Upcoming</span><span className="font-semibold text-primary">View all</span></div>
                  {DEMO_ROWS.map((r, i) => (
                    <div key={r.initials} data-reveal={i + 4} className="flex items-center gap-2.5 border-t border-slate-100 px-3 py-2 text-xs">
                      <span className={`inline-flex size-[26px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-navy ${r.avatar}`}>{r.initials}</span>
                      <span className="min-w-0 flex-1 truncate font-medium text-navy">{r.dept}</span>
                      <span className="text-muted">{r.time}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${r.tone}`}>{r.state}</span>
                    </div>
                  ))}
                </div>
                <div className="relative hidden w-[210px] shrink-0 flex-col gap-2 rounded-xl border border-slate-100 bg-white p-3 text-xs md:flex">
                  <p className="mb-0.5 font-semibold text-navy">New appointment</p>
                  <span className="flex h-8 items-center rounded-lg border border-border px-2.5 text-navy"><span className="type">Patient · Rao</span></span>
                  <span className="flex h-8 items-center rounded-lg border border-border px-2.5 text-navy"><span className="type type-2">Dr. · General</span></span>
                  <span className="flex h-8 items-center rounded-lg border border-border px-2.5 text-navy"><span className="type type-3">Mon · 10:00</span></span>
                  <span className="press flex h-[34px] items-center justify-center rounded-lg bg-primary font-semibold text-white">Book</span>
                  <svg className="cursor" viewBox="0 0 24 24" width="22" height="22"><path d="M4 2l15 9-6.5 1.5L9.5 19z" className="fill-navy stroke-white" strokeWidth="1.5" strokeLinejoin="round" /></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div className="absolute bottom-0 -left-9 hidden w-[200px] animate-float rounded-[18px] bg-navy px-[18px] py-4 text-white shadow-[0_24px_48px_-14px_rgba(23,59,87,0.5)] sm:block" aria-hidden="true">
          <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.08em] text-mint-on-dark uppercase">
            <span className="size-2 animate-live-pulse rounded-full bg-brand-light"></span>Now serving
          </p>
          <p className="font-display text-[42px] leading-[1.1] font-bold tabular-nums">A-{token}</p>
          <p className="mt-1 text-xs text-navy-soft tabular-nums">Room 2 · Next A-{token + 1}, A-{token + 2}</p>
        </div>
        <div className="absolute -top-2 -right-7 hidden w-[210px] animate-float rounded-2xl border border-border bg-white p-3.5 shadow-[0_20px_40px_-14px_rgba(23,59,87,0.28)] [animation-delay:-2s] sm:block" aria-hidden="true">
          <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy">
            <svg className="beat" viewBox="0 0 24 24" width="16" height="16"><path className="fill-coral" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3 1.7-1.8 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" /></svg>
            Vitals recorded
          </p>
          <svg viewBox="0 0 180 40" width="100%" height="36"><path className="ecg stroke-primary" d="M0 22 H40 L48 22 L54 8 L62 34 L70 14 L76 22 H110 L116 22 L122 6 L130 36 L138 16 L144 22 H180" fill="none" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" /></svg>
          <div className="grid grid-cols-2 gap-1 text-xs text-slate-600">
            <span>BP <strong className="text-navy">120/80</strong></span><span>Pulse <strong className="text-navy">72</strong></span>
            <span>Temp <strong className="text-navy">98.6°F</strong></span><span>SpO₂ <strong className="text-navy">98%</strong></span>
          </div>
        </div>
        <div className="toast absolute right-2 bottom-0 hidden items-center gap-2.5 rounded-[14px] border border-border bg-white px-4 py-3 text-[13px] shadow-[0_20px_40px_-14px_rgba(23,59,87,0.3)] sm:flex" aria-hidden="true">
          <span className="inline-flex size-[30px] items-center justify-center rounded-full bg-primary text-white"><Icon name="check" size={16} stroke={3} /></span>
          <span><strong className="block text-navy">Appointment booked</strong><span className="text-muted">Mon · 10:00 · Token A-17</span></span>
        </div>
      </div>  );
}
