'use client';

import Link from 'next/link';
import { Icon } from '@/components/icon';
import { SectionHeading } from '@/components/site/section-heading';
import { choosePlanUsers, useChosenPlanUsers } from '@/lib/chosen-plan';
import {
  DEFAULT_USERS,
  MAX_USERS,
  MIN_USERS,
  PLANS,
  SLIDER_MAX,
  breakdownFor,
  clampUsers,
  hintFor,
  planFor,
  rangeLabel,
  totalFor,
  usersForChoice,
} from '@/lib/content/pricing';

const TICKS = ['1', '3', '5', '7', '9', '11', '13', `${SLIDER_MAX}+`];

/** The users slider and the plan cards share one user count, so both live in this client component. */
export function PricingCalculator() {
  // Nothing counts as chosen until the visitor changes the count, picks a plan or presses "Get started".
  const users = useChosenPlanUsers() ?? DEFAULT_USERS;
  const setUsers = (n: number) => choosePlanUsers(clampUsers(n));

  const plan = planFor(users);
  const total = totalFor(users);
  const hint = hintFor(users);

  return (
    <>
      {/* Calculator */}
      <section className="bg-bg">
        <div className="mx-auto max-w-[1200px] border-x border-dashed border-border px-6 pt-[88px]">
          <div className="flex flex-wrap overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_40px_80px_-32px_rgba(23,59,87,0.25)]">
            <div className="min-w-0 flex-[1_1_560px] p-7 md:p-11">
              <p className="eyebrow">Price calculator</p>
              <h2 className="mb-2 font-display text-[26px] font-semibold text-navy md:text-[28px]">How many users will sign in?</h2>
              <p className="mb-9 text-[15px] text-slate-600">Every doctor, receptionist, nurse or admin with their own login counts as one user.</p>

              <div className="mb-[18px] flex items-end justify-between gap-4">
                <label htmlFor="price-users" className="text-[15px] font-semibold text-navy">
                  Users
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="One user fewer"
                    onClick={() => setUsers(users - 1)}
                    disabled={users <= MIN_USERS}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-slate-300 text-navy hover:border-navy disabled:opacity-40"
                  >
                    <span aria-hidden="true" className="text-2xl leading-none">
                      −
                    </span>
                  </button>
                  <output htmlFor="price-users" className="min-w-[88px] text-center font-display text-[40px] leading-none font-bold text-navy tabular-nums">
                    {users}
                  </output>
                  <button
                    type="button"
                    aria-label="One user more"
                    onClick={() => setUsers(users + 1)}
                    disabled={users >= MAX_USERS}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-slate-300 text-navy hover:border-navy disabled:opacity-40"
                  >
                    <Icon name="plus" size={18} stroke={2.2} />
                  </button>
                </div>
              </div>
              <input
                id="price-users"
                type="range"
                min={MIN_USERS}
                max={SLIDER_MAX}
                step={1}
                value={Math.min(users, SLIDER_MAX)}
                onChange={(e) => setUsers(Number(e.target.value))}
                aria-valuetext={`${users}${users === 1 ? ' user' : ' users'}`}
                className="h-2 w-full cursor-pointer accent-primary"
              />
              <div className="mt-2.5 flex justify-between text-[13px] text-muted" aria-hidden="true">
                {TICKS.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <ul className="mt-7 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {PLANS.map((p) => (
                  <li
                    key={p.id}
                    className={`rounded-xl border px-3 py-2.5 ${plan.id === p.id ? 'border-primary bg-primary-soft' : 'border-border/70 bg-bg'}`}
                  >
                    <p className="text-xs text-muted">{rangeLabel(p)}</p>
                    <p className="text-sm font-semibold text-navy">
                      {p.name} · ₹{p.rate}
                      {p.perUser ? ' each' : ''}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5 bg-navy p-7 text-slate-300 md:p-11" aria-live="polite">
              <p className="inline-flex items-center gap-2 self-start rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-mint-on-dark">
                <Icon name="sparkle" size={16} />
                {plan.name} plan
              </p>
              <div>
                <p className="mb-1 text-[15px]">Your monthly total</p>
                <p className="font-display text-[48px] leading-[1.05] font-bold tracking-[-0.03em] text-white tabular-nums md:text-[56px]">
                  ₹{total}
                  <span className="font-sans text-base font-medium tracking-normal text-navy-soft"> / month</span>
                </p>
              </div>
              <dl className="flex flex-col gap-2.5 border-t border-white/15 pt-[18px] text-[15px] tabular-nums">
                <div className="flex justify-between gap-3">
                  <dt>{breakdownFor(users)}</dt>
                  <dd className="font-semibold text-white">₹{total}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Per user</dt>
                  <dd className="font-semibold text-white">₹{plan.rate}</dd>
                </div>
              </dl>
              {hint && <p className="rounded-[10px] bg-sun/15 px-3 py-2.5 text-sm text-amber-200">{hint}</p>}
              <Link href="/contact" onClick={() => setUsers(users)} className="btn-pill mt-auto h-[52px] bg-sun text-base text-navy hover:bg-amber-300">
                Get started with {plan.name} <Icon name="arrowRight" />
              </Link>
              <p className="text-[13px] text-navy-soft">Prices in ₹, billed monthly. Applicable taxes extra.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-bg">
        <div className="mx-auto max-w-[1200px] border-x border-dashed border-border px-6 pt-[72px] pb-24 md:pb-[120px]">
          <SectionHeading
            className="mb-10 max-w-[760px]"
            title="Pick the plan that fits."
            lead="Same features for every user — the per-user price drops as your team grows."
          />
          <div className="grid items-stretch gap-6 md:grid-cols-3">
            {PLANS.map((p) => {
              const on = plan.id === p.id;
              return (
                <article
                  key={p.id}
                  className={`relative flex flex-col gap-[22px] rounded-3xl border p-9 ${
                    on
                      ? 'border-navy bg-navy text-slate-300 shadow-[0_40px_80px_-24px_rgba(23,59,87,0.45)]'
                      : 'border-border bg-white text-slate-600'
                  }`}
                >
                  {on && (
                    <span className="absolute top-6 right-6 rounded-full bg-sun px-3 py-1 text-[13px] font-bold text-navy">Your plan</span>
                  )}
                  <span
                    className={`inline-flex size-[52px] items-center justify-center rounded-[14px] ${
                      on ? 'bg-white/10 text-mint-on-dark' : 'bg-primary-soft text-primary'
                    }`}
                  >
                    <Icon name={p.icon} size={26} />
                  </span>
                  <div>
                    <h3 className={`mb-1.5 font-display text-2xl font-semibold ${on ? 'text-white' : 'text-navy'}`}>{p.name}</h3>
                    <p className="text-[15px]">{p.lead}</p>
                  </div>
                  <div>
                    <p className={`font-display text-[44px] leading-[1.1] font-bold tracking-[-0.02em] ${on ? 'text-white' : 'text-navy'}`}>
                      ₹{p.rate}
                      <span className={`font-sans text-[15px] font-medium tracking-normal ${on ? 'text-navy-soft' : 'text-muted'}`}>
                        {' '}
                        {p.perUser ? 'per user / month' : '/ month'}
                      </span>
                    </p>
                    <p
                      className={`mt-2 inline-flex rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${
                        on ? 'bg-mint-on-dark/15 text-mint-on-dark' : 'bg-slate-100 text-slate'
                      }`}
                    >
                      {p.rule}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setUsers(usersForChoice(p, users))}
                    aria-pressed={on}
                    className={`btn-pill ${on ? 'bg-sun text-navy' : 'border border-slate-300 text-navy hover:border-navy'}`}
                  >
                    {on ? 'Selected' : `Choose ${p.name}`}
                  </button>
                  <ul className={`flex flex-col gap-3.5 border-t pt-5 text-[15px] ${on ? 'border-white/15' : 'border-border/70'}`}>
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex size-[22px] shrink-0 items-center justify-center rounded-full ${
                            on ? 'bg-mint-on-dark text-navy' : 'bg-primary-soft text-primary'
                          }`}
                        >
                          <Icon name="check" size={13} stroke={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
