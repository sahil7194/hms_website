/** What the app's waiting-room screen (/display/queue) shows, drawn with sample data. Decorative: the caption beside it says the same in words. */
const PANELS = [
  { doctor: 'Dr. Mehta', room: 'General medicine', token: 12, state: 'Please go in', name: 'Ravi K.', called: true, next: [13, 14, 15], waiting: 6 },
  { doctor: 'Dr. Iyer', room: 'Paediatrics', token: 7, state: 'In consultation', name: 'Sara P.', called: false, next: [8, 9, 10], waiting: 4 },
];

export function TvDisplay() {
  return (
    <div aria-hidden="true" className="rounded-3xl bg-navy p-3 shadow-[0_40px_80px_-32px_rgba(23,59,87,0.45)] md:p-4">
      <div className="flex flex-col gap-3 rounded-2xl bg-navy-deep p-4 text-white md:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-display text-lg font-semibold">Waiting room</p>
          <p className="text-lg font-semibold tabular-nums">10:42 am</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {PANELS.map((p) => (
            <div key={p.doctor} className="overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
              <div className="px-4 pt-3.5">
                <p className="font-semibold">{p.doctor}</p>
                <p className="text-[13px] text-navy-soft">{p.room}</p>
              </div>
              <div className="flex items-center gap-4 px-4 py-4">
                <div className={`flex size-[84px] shrink-0 flex-col items-center justify-center rounded-xl ${p.called ? 'bg-sun text-navy' : 'bg-primary text-white'}`}>
                  <span className="text-[11px] font-semibold tracking-[0.1em] uppercase">Token</span>
                  <span className="font-display text-[40px] leading-none font-bold tabular-nums">{p.token}</span>
                </div>
                <div className="min-w-0">
                  <p className={`text-[13px] font-semibold ${p.called ? 'text-sun' : 'text-mint-on-dark'}`}>{p.state}</p>
                  <p className="truncate text-lg font-semibold">{p.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3 text-[13px]">
                <span className="text-navy-soft">Next</span>
                {p.next.map((n) => (
                  <span key={n} className="rounded-md bg-white/10 px-2 py-0.5 font-semibold tabular-nums">{n}</span>
                ))}
                <span className="ml-auto text-navy-soft">{p.waiting} waiting</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
