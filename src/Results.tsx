import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import QRCode from 'qrcode';
import { motion } from 'motion/react';
import { ArrowLeft, Download, FileSpreadsheet, Lock, MessageSquareText, Printer, RotateCcw, Star, Users } from 'lucide-react';
import { EMOJI, EMOJI_LABELS, SURVEYS, type Question, type Response, type Survey } from './surveys';
import { Icon, PrototypeBar, TrinityCredit, allResponses, clearOwn, useTheme } from './shared';

const PIN = '2026';
const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);
const ago = (iso: string) => {
  const h = (Date.now() - new Date(iso).getTime()) / 3_600_000;
  if (h < 1) return 'just now';
  if (h < 24) return `${Math.floor(h)} h ago`;
  return `${Math.floor(h / 24)} d ago`;
};

export function Results({ survey }: { survey: Survey }) {
  useTheme(survey.theme);
  const index = SURVEYS.indexOf(survey);
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem('trinity-survey-demo:pin') === PIN);
  useEffect(() => {
    document.title = `Results · ${survey.business} — Survey (Prototype)`;
  }, [survey]);

  return (
    <div className="min-h-screen">
      <PrototypeBar label={`${survey.kind} · owner results`} index={index} total={SURVEYS.length} prev={SURVEYS[index - 1]} next={SURVEYS[index + 1]} results />
      {unlocked ? <Dashboard survey={survey} /> : <PinGate survey={survey} onOpen={() => setUnlocked(true)} />}
    </div>
  );
}

function PinGate({ survey, onOpen }: { survey: Survey; onOpen: () => void }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (pin === PIN) {
      sessionStorage.setItem('trinity-survey-demo:pin', PIN);
      onOpen();
    } else setError('That PIN is not right.');
  };
  return (
    <div className="max-w-sm mx-auto px-4 py-16 text-center">
      <span className="mx-auto w-14 h-14 rounded-2xl bg-brand-soft text-brand grid place-items-center"><Lock className="w-6 h-6" /></span>
      <h1 className="mt-5 font-display text-3xl font-bold">Owner results</h1>
      <p className="mt-2 text-ink-soft">Only {survey.business} can see the replies. Enter the owner PIN.</p>
      <form onSubmit={submit} className="mt-6 space-y-3">
        <input value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} inputMode="numeric" autoFocus aria-label="Owner PIN"
          placeholder="••••" className="w-full h-14 rounded-2xl border border-line bg-white text-center text-2xl tracking-[0.6em] font-semibold outline-none focus:border-brand" />
        {error && <p className="text-sm font-medium text-bad">{error}</p>}
        <button className="btn-brand w-full h-12">Open results</button>
      </form>
      <p className="mt-4 rounded-xl bg-gold-soft text-[#6b4a10] text-sm px-4 py-2.5">Prototype PIN: <b className="tracking-widest">{PIN}</b></p>
      <a href={`#/${survey.slug}`} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-dark hover:underline"><ArrowLeft className="w-4 h-4" /> Back to the form</a>
    </div>
  );
}

function Dashboard({ survey }: { survey: Survey }) {
  const [version, setVersion] = useState(0);
  const responses = useMemo(() => allResponses(survey), [survey, version]);
  const own = responses.filter(r => !r.sample).length;
  const ratingQ = survey.questions.find(q => q.type === 'stars' || q.type === 'emoji');
  const npsQ = survey.questions.find(q => q.type === 'nps');
  const avg = ratingQ ? average(responses, ratingQ.id) : 0;
  const nps = npsQ ? npsScore(responses, npsQ.id) : null;
  const week = responses.filter(r => Date.now() - new Date(r.at).getTime() < 7 * 86_400_000).length;

  return (
    <div className="wrap py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-brand text-white grid place-items-center shadow-glow"><Icon name={survey.logoIcon} className="w-6 h-6" /></span>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark">Owner results</div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight">{survey.business} · {survey.kind}</h1>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => exportCsv(survey, responses)} className="btn-dark"><FileSpreadsheet className="w-4 h-4" /> Export CSV</button>
          <a href={`#/${survey.slug}`} className="btn-ghost">Open the form</a>
          {own > 0 && <button onClick={() => { clearOwn(survey.slug); setVersion(v => v + 1); }} className="btn-ghost"><RotateCcw className="w-4 h-4" /> Remove my test replies</button>}
        </div>
      </div>

      <p className="mt-4 text-sm text-ink-muted">
        Prototype: showing {survey.sampleCount} made-up sample replies{own ? ` plus ${own} from you` : ''}. In a real form, every reply is stored securely and updates here live.
      </p>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi label="Responses" value={String(responses.length)} hint={`${week} in the last 7 days`} />
        {ratingQ && <Kpi label="Average rating" value={`${avg.toFixed(1)} / 5`} hint={ratingQ.title} icon={<Star className="w-4 h-4 text-amber-400" fill="currentColor" />} />}
        {nps && <Kpi label="Recommend score" value={`${nps.score > 0 ? '+' : ''}${nps.score}`} hint={`${nps.promoters}% would recommend · NPS`} />}
        <Kpi label="With comments" value={String(responses.filter(r => survey.questions.some(q => q.type === 'text' && typeof r.answers[q.id] === 'string' && (r.answers[q.id] as string).trim())).length)} hint="Written suggestions" />
      </div>

      <div className="mt-5 grid lg:grid-cols-[1.4fr_1fr] gap-5">
        <Panel title="Responses per day" sub="Last 14 days"><PerDay responses={responses} /></Panel>
        <QrPanel survey={survey} />
      </div>

      <div className="mt-5 grid md:grid-cols-2 gap-5">
        {survey.questions.map(q => (
          <Panel key={q.id} title={q.title} sub={`${answered(responses, q.id)} answers`} wide={q.type === 'text'}>
            <QuestionSummary q={q} responses={responses} />
          </Panel>
        ))}
      </div>

      <div className="mt-10 text-center space-y-2">
        <p className="text-xs text-ink-muted">Owner view of a sample form in <a href="#/all" className="font-semibold text-brand-dark hover:underline">Survey (Prototype)</a>.</p>
        <TrinityCredit />
      </div>
    </div>
  );
}

/* ---------- pieces ---------- */

function Kpi({ label, value, hint, icon }: { label: string; value: string; hint?: string; icon?: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="card relative overflow-hidden p-5">
      <span className="absolute inset-x-0 top-0 h-1 bg-brand" aria-hidden />
      <span className="pointer-events-none absolute -right-8 -bottom-10 w-28 h-28 rounded-full bg-brand/10" aria-hidden />
      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{label}</div>
      <div className="mt-2 font-display text-3xl font-bold tabular-nums flex items-center gap-2">{value}{icon}</div>
      {hint && <div className="mt-1 text-xs text-ink-muted line-clamp-1">{hint}</div>}
    </motion.div>
  );
}

function Panel({ title, sub, children, wide = false }: { title: string; sub?: string; children: ReactNode; wide?: boolean }) {
  return (
    <motion.section initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`card p-5 sm:p-6 hover:shadow-glow transition-shadow duration-500 ${wide ? 'md:col-span-2' : ''}`}>
      <h2 className="font-semibold leading-snug flex items-center gap-2"><span className="w-1.5 h-4 rounded-full bg-brand" aria-hidden />{title}</h2>
      {sub && <p className="text-xs text-ink-muted mt-0.5">{sub}</p>}
      <div className="mt-4">{children}</div>
    </motion.section>
  );
}

function Bar({ label, count, total, emphasis = false }: { label: ReactNode; count: number; total: number; emphasis?: boolean }) {
  const p = pct(count, total);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
      <div className="text-sm text-ink-soft truncate">{label}</div>
      <div className="text-sm tabular-nums text-ink"><b>{p}%</b> <span className="text-ink-muted text-xs">({count})</span></div>
      <div className="col-span-2 h-2.5 rounded-full bg-black/[0.05] overflow-hidden">
        <motion.div className={`h-full rounded-full ${emphasis ? 'bg-brand' : 'bg-brand/70'}`} initial={{ width: 0 }} whileInView={{ width: `${p}%` }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
      </div>
    </div>
  );
}

function answered(rs: Response[], id: string) {
  return rs.filter(r => r.answers[id] !== undefined && r.answers[id] !== '' && !(Array.isArray(r.answers[id]) && (r.answers[id] as string[]).length === 0)).length;
}

function average(rs: Response[], id: string) {
  const vals = rs.map(r => r.answers[id]).filter((v): v is number => typeof v === 'number');
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
}

function npsScore(rs: Response[], id: string) {
  const vals = rs.map(r => r.answers[id]).filter((v): v is number => typeof v === 'number');
  const n = vals.length || 1;
  const promoters = pct(vals.filter(v => v >= 9).length, n);
  const detractors = pct(vals.filter(v => v <= 6).length, n);
  return { score: promoters - detractors, promoters, passives: 100 - promoters - detractors, detractors, count: vals.length };
}

function QuestionSummary({ q, responses }: { q: Question; responses: Response[] }) {
  const total = answered(responses, q.id);

  if (q.type === 'stars' || q.type === 'emoji') {
    const avg = average(responses, q.id);
    const counts = [5, 4, 3, 2, 1].map(n => ({ n, c: responses.filter(r => r.answers[q.id] === n).length }));
    return (
      <div className="grid sm:grid-cols-[auto_1fr] gap-5 items-center">
        <div className="text-center sm:pr-5 sm:border-r border-line">
          <div className="font-display text-4xl font-bold tabular-nums">{avg.toFixed(1)}</div>
          <div className="text-xs text-ink-muted">out of 5</div>
        </div>
        <div className="space-y-2.5">
          {counts.map(({ n, c }) => (
            <Bar key={n} total={total} count={c} emphasis={n >= 4}
              label={q.type === 'emoji' ? <span><span aria-hidden>{EMOJI[n - 1]}</span> {EMOJI_LABELS[n - 1]}</span> : <span>{'★'.repeat(n)}<span className="text-line">{'★'.repeat(5 - n)}</span></span>} />
          ))}
        </div>
      </div>
    );
  }

  if (q.type === 'nps') {
    const s = npsScore(responses, q.id);
    const segs = [
      { l: 'Detractors (0–6)', v: s.detractors, c: 'bg-bad' },
      { l: 'Passives (7–8)', v: s.passives, c: 'bg-mid' },
      { l: 'Promoters (9–10)', v: s.promoters, c: 'bg-good' },
    ];
    return (
      <div>
        <div className="flex items-end gap-3">
          <div className="font-display text-4xl font-bold tabular-nums">{s.score > 0 ? '+' : ''}{s.score}</div>
          <div className="text-xs text-ink-muted pb-1.5">Net Promoter Score: % promoters minus % detractors (−100 to +100)</div>
        </div>
        <div className="mt-4 flex h-4 rounded-full overflow-hidden gap-[2px]" role="img" aria-label={segs.map(x => `${x.l} ${x.v}%`).join(', ')}>
          {segs.map(x => <span key={x.l} className={x.c} style={{ width: `${x.v}%` }} />)}
        </div>
        <ul className="mt-3 grid grid-cols-3 gap-2 text-xs">
          {segs.map(x => (
            <li key={x.l} className="flex items-start gap-1.5"><span className={`mt-0.5 w-2.5 h-2.5 rounded-sm shrink-0 ${x.c}`} /><span><b className="text-ink text-sm">{x.v}%</b><br /><span className="text-ink-muted">{x.l}</span></span></li>
          ))}
        </ul>
      </div>
    );
  }

  if (q.type === 'choice' || q.type === 'multi') {
    const rows = q.options!
      .map(o => ({ o, c: responses.filter(r => (q.type === 'multi' ? ((r.answers[q.id] as string[]) ?? []).includes(o) : r.answers[q.id] === o)).length }))
      .sort((a, b) => b.c - a.c);
    return (
      <div className="space-y-2.5">
        {rows.map((r, i) => <Bar key={r.o} label={r.o} count={r.c} total={total} emphasis={i === 0} />)}
        {q.type === 'multi' && <p className="text-xs text-ink-muted pt-1">People could pick more than one, so totals add up to more than 100%.</p>}
      </div>
    );
  }

  if (q.type === 'yesno') {
    const yes = responses.filter(r => r.answers[q.id] === true).length;
    const no = responses.filter(r => r.answers[q.id] === false).length;
    return (
      <div>
        <div className="flex h-4 rounded-full overflow-hidden gap-[2px]" role="img" aria-label={`Yes ${pct(yes, total)}%, No ${pct(no, total)}%`}>
          <span className="bg-good" style={{ width: `${pct(yes, total)}%` }} />
          <span className="bg-bad" style={{ width: `${pct(no, total)}%` }} />
        </div>
        <div className="mt-3 flex justify-between text-sm">
          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm bg-good" /> Yes <b className="tabular-nums">{pct(yes, total)}%</b> <span className="text-ink-muted text-xs">({yes})</span></span>
          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm bg-bad" /> No <b className="tabular-nums">{pct(no, total)}%</b> <span className="text-ink-muted text-xs">({no})</span></span>
        </div>
      </div>
    );
  }

  const seen = new Set<string>();
  const comments = responses
    .filter(r => typeof r.answers[q.id] === 'string' && (r.answers[q.id] as string).trim())
    .filter(r => {
      const t = (r.answers[q.id] as string).trim().toLowerCase();
      if (seen.has(t)) return false;
      seen.add(t);
      return true;
    })
    .slice(0, 6);
  return comments.length ? (
    <ul className="grid sm:grid-cols-2 gap-3">
      {comments.map(r => (
        <li key={r.id} className="rounded-2xl bg-paper border border-line p-4">
          <p className="text-[15px] flex gap-2"><MessageSquareText className="w-4 h-4 mt-1 text-brand shrink-0" /> {r.answers[q.id] as string}</p>
          <p className="mt-2 text-xs text-ink-muted">{ago(r.at)}{!r.sample && <span className="ml-2 rounded-full bg-brand-soft text-brand-dark px-2 py-0.5 font-semibold">You</span>}</p>
        </li>
      ))}
    </ul>
  ) : <p className="text-sm text-ink-muted">No comments yet.</p>;
}

/** Column chart of replies per day; one series, so no legend. Hover shows the exact count. */
function PerDay({ responses }: { responses: Response[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (13 - i));
    const next = d.getTime() + 86_400_000;
    return { d, c: responses.filter(r => { const t = new Date(r.at).getTime(); return t >= d.getTime() && t < next; }).length };
  });
  const max = Math.max(...days.map(x => x.c), 1);
  const step = max <= 5 ? 1 : max <= 10 ? 2 : max <= 25 ? 5 : 10;
  const top = Math.ceil(max / step) * step;
  const W = 520, H = 180, L = 28, B = 22, T = 8;
  const band = (W - L) / days.length;
  const bw = Math.min(24, band * 0.62);
  const y = (v: number) => T + (H - T - B) * (1 - v / top);
  const h = hover !== null ? days[hover] : null;
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Responses per day for the last 14 days">
        {Array.from({ length: top / step + 1 }, (_, i) => i * step).map(t => (
          <g key={t}>
            <line x1={L} x2={W} y1={y(t)} y2={y(t)} stroke="#ECE6DA" />
            <text x={L - 6} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#6F685C">{t}</text>
          </g>
        ))}
        {days.map((x, i) => {
          const cx = L + band * i + band / 2;
          const top0 = y(x.c);
          const hgt = y(0) - top0;
          const r = Math.min(4, hgt);
          return (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect x={L + band * i} y={T} width={band} height={H - T - B} fill={hover === i ? '#F4EFE6' : 'transparent'} />
              {x.c > 0 && (
                <path d={`M${cx - bw / 2},${y(0)} V${top0 + r} Q${cx - bw / 2},${top0} ${cx - bw / 2 + r},${top0} H${cx + bw / 2 - r} Q${cx + bw / 2},${top0} ${cx + bw / 2},${top0 + r} V${y(0)} Z`}
                  className="fill-brand" />
              )}
              {(i % 2 === 1 || i === 13) && <text x={cx} y={H - 6} textAnchor="middle" fontSize="11" fill="#6F685C">{i === 13 ? 'Today' : x.d.getDate()}</text>}
            </g>
          );
        })}
        <line x1={L} x2={W} y1={y(0)} y2={y(0)} stroke="#D8D0C2" />
      </svg>
      {h && (
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 rounded-lg bg-ink text-white text-xs px-2.5 py-1.5 tabular-nums">
          {h.d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}: <b>{h.c}</b> {h.c === 1 ? 'reply' : 'replies'}
        </div>
      )}
    </div>
  );
}

function QrPanel({ survey }: { survey: Survey }) {
  const url = `${window.location.origin}${window.location.pathname}#/${survey.slug}`;
  const [svg, setSvg] = useState('');
  useEffect(() => {
    QRCode.toString(url, { type: 'svg', margin: 1, color: { dark: '#17140F', light: '#FFFFFF' } }).then(setSvg).catch(() => setSvg(''));
  }, [url]);
  const download = async () => {
    const data = await QRCode.toDataURL(url, { width: 800, margin: 2 });
    const a = document.createElement('a');
    a.href = data;
    a.download = `${survey.slug}-feedback-qr.png`;
    a.click();
  };
  return (
    <section className="card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5">
      <div className="w-40 h-40 shrink-0 rounded-2xl border border-line p-2 bg-white [&_svg]:w-full [&_svg]:h-full" aria-label="QR code that opens the form"
        dangerouslySetInnerHTML={{ __html: svg }} />
      <div>
        <h2 className="font-semibold">Share with a QR code</h2>
        <p className="mt-1 text-sm text-ink-soft">{survey.shareVia}. Customers scan it and the form opens on their phone.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={download} className="btn-brand h-10"><Download className="w-4 h-4" /> Download QR</button>
          <button onClick={() => window.print()} className="btn-ghost h-10"><Printer className="w-4 h-4" /> Print</button>
        </div>
        <p className="mt-3 text-xs text-ink-muted break-all flex items-center gap-1"><Users className="w-3.5 h-3.5 shrink-0" /> {url}</p>
      </div>
    </section>
  );
}

function exportCsv(survey: Survey, responses: Response[]) {
  const esc = (v: unknown) => {
    const s = v === undefined ? '' : Array.isArray(v) ? v.join('; ') : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = ['Submitted at', 'Sample', ...survey.questions.map(q => q.title)];
  const rows = responses.map(r => [new Date(r.at).toLocaleString('en-IN'), r.sample ? 'Yes' : 'No', ...survey.questions.map(q => r.answers[q.id])]);
  const csv = [head, ...rows].map(row => row.map(esc).join(',')).join('\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${survey.slug}-responses.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
