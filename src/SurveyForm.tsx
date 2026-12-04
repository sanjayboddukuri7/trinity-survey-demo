import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BarChart3, Check, Clock, RotateCcw, Star } from 'lucide-react';
import { EMOJI, EMOJI_LABELS, SURVEYS, type Answer, type Question, type Survey } from './surveys';
import { Icon, PrototypeBar, TrinityCredit, saveResponse, useTheme } from './shared';

const STAR_LABELS = ['Very bad', 'Bad', 'Okay', 'Good', 'Excellent'];

const isEmpty = (a: Answer | undefined) =>
  a === undefined || a === '' || (Array.isArray(a) && a.length === 0) || (typeof a === 'string' && a.trim() === '');

export function SurveyForm({ survey }: { survey: Survey }) {
  useTheme(survey.theme);
  const index = SURVEYS.indexOf(survey);
  const [step, setStep] = useState(-1); // -1 welcome, 0..n-1 questions, n = thanks
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [error, setError] = useState('');
  const qs = survey.questions;
  const q = qs[step];

  useEffect(() => {
    document.title = `${survey.business} · ${survey.kind} — Survey (Prototype)`;
  }, [survey]);

  // The step that is really on screen. Clicks on a question that is sliding away
  // (a fast double tap) must not answer it again or skip the next question.
  const stepRef = useRef(step);
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const go = (to: number) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    stepRef.current = to;
    setDir(to > step ? 1 : -1);
    setError('');
    setStep(to);
  };

  const submit = (final: Record<string, Answer>) => {
    saveResponse(survey.slug, { id: crypto.randomUUID(), at: new Date().toISOString(), answers: final });
    go(qs.length);
  };

  const next = (current = answers) => {
    if (stepRef.current !== step) return;
    if (q.required && isEmpty(current[q.id])) {
      setError('Please answer this question to continue.');
      return;
    }
    if (step === qs.length - 1) submit(current);
    else go(step + 1);
  };

  const set = (value: Answer, autoAdvance = false) => {
    if (stepRef.current !== step) return;
    const updated = { ...answers, [q.id]: value };
    setAnswers(updated);
    setError('');
    if (timer.current) clearTimeout(timer.current); // changed their mind: restart the short pause
    if (autoAdvance) timer.current = window.setTimeout(() => next(updated), 320);
  };

  const restart = () => {
    setAnswers({});
    go(-1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PrototypeBar label={survey.kind} index={index} total={SURVEYS.length} prev={SURVEYS[index - 1]} next={SURVEYS[index + 1]} />

      <div className="flex-1 grid lg:grid-cols-[0.9fr_1.1fr]">
      <SidePanel survey={survey} step={step} total={qs.length} />
      <div className="w-full max-w-xl mx-auto px-4 py-8 sm:py-12 flex flex-col lg:justify-center">
        {/* business header */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-brand text-white grid place-items-center shadow-glow"><Icon name={survey.logoIcon} /></span>
            <span className="font-display font-bold text-lg">{survey.business}</span>
          </div>
          <a href={`#/${survey.slug}/results`} className="text-sm font-semibold text-brand-dark hover:underline inline-flex items-center gap-1">
            <BarChart3 className="w-4 h-4" /> Owner results
          </a>
        </div>

        {step >= 0 && step < qs.length && (
          <div className="mb-5">
            <div className="flex justify-between text-xs text-ink-muted mb-1.5">
              <span>Question {step + 1} of {qs.length}</span>
              <span>{Math.round((step / qs.length) * 100)}% done</span>
            </div>
            <div className="h-1.5 rounded-full bg-black/[0.06] overflow-hidden">
              <motion.div className="h-full bg-brand rounded-full" animate={{ width: `${(step / qs.length) * 100}%` }} transition={{ duration: 0.4 }} />
            </div>
          </div>
        )}

        <div className="card p-6 sm:p-8 flex-1 sm:flex-none min-h-[380px] relative overflow-hidden">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -30 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="h-full flex flex-col"
            >
              {step === -1 && (
                <div className="flex-1 flex flex-col justify-center text-center">
                  <span className="mx-auto w-16 h-16 rounded-2xl bg-brand-soft text-brand grid place-items-center"><Icon name={survey.logoIcon} className="w-8 h-8" /></span>
                  <h1 className="mt-5 font-display text-3xl sm:text-4xl font-bold leading-tight">{survey.title}</h1>
                  <p className="mt-3 text-ink-soft text-lg">{survey.intro}</p>
                  <p className="mt-4 text-sm text-ink-muted inline-flex items-center justify-center gap-1.5"><Clock className="w-4 h-4" /> About {survey.minutes} minute{survey.minutes > 1 ? 's' : ''} · {qs.length} questions</p>
                  <button onClick={() => go(0)} className="btn-brand mt-8 mx-auto h-12 px-8 text-[15px]">Start <ArrowRight className="w-4 h-4" /></button>
                </div>
              )}

              {q && (
                <form className="flex-1 flex flex-col" onSubmit={e => { e.preventDefault(); next(); }}>
                  <h2 className="font-display text-2xl sm:text-[28px] font-bold leading-snug">
                    {q.title}{!q.required && <span className="ml-2 align-middle text-xs font-sans font-medium text-ink-muted">(optional)</span>}
                  </h2>
                  {q.help && <p className="mt-1.5 text-sm text-ink-muted">{q.help}</p>}
                  <div className="mt-6 flex-1">
                    <QuestionInput q={q} value={answers[q.id]} onChange={set} />
                  </div>
                  {error && <p role="alert" className="mt-4 text-sm font-medium text-bad">{error}</p>}
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button type="button" onClick={() => go(step - 1)} className="btn-ghost"><ArrowLeft className="w-4 h-4" /> Back</button>
                    <div className="flex gap-2">
                      {!q.required && isEmpty(answers[q.id]) && step < qs.length - 1 && (
                        <button type="button" onClick={() => go(step + 1)} className="btn text-ink-muted hover:text-ink">Skip</button>
                      )}
                      <button type="submit" className="btn-brand">{step === qs.length - 1 ? 'Submit' : 'Next'} {step === qs.length - 1 ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}</button>
                    </div>
                  </div>
                </form>
              )}

              {step === qs.length && (
                <div className="flex-1 flex flex-col justify-center text-center" role="status">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    className="mx-auto w-16 h-16 rounded-full bg-brand text-white grid place-items-center"><Check className="w-8 h-8" /></motion.span>
                  <h1 className="mt-5 font-display text-3xl font-bold">Thank you!</h1>
                  <p className="mt-3 text-ink-soft text-lg">{survey.thanks}</p>
                  <p className="mt-4 text-xs text-ink-muted">Prototype: your answers are saved only in this browser and now appear in the owner results.</p>
                  <div className="mt-7 flex flex-wrap justify-center gap-2">
                    <a href={`#/${survey.slug}/results`} className="btn-brand"><BarChart3 className="w-4 h-4" /> See owner results</a>
                    <button onClick={restart} className="btn-ghost"><RotateCcw className="w-4 h-4" /> Fill again</button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 text-center space-y-3">
          <p className="text-xs text-ink-muted">
            Sample {survey.kind.toLowerCase()} form from <a href="#/all" className="font-semibold text-brand-dark hover:underline">Survey (Prototype)</a>. {survey.business} is made up.
          </p>
          <TrinityCredit />
        </div>
      </div>
      </div>
    </div>
  );
}

const PHOTO: Record<string, [string, string]> = {
  restaurant: ['1668236543090-82eba5ee5976', 'paul19977'],
  product: ['1629198688000-71f23e745b6e', 'reubenmansell'],
};

/** Left side on wide screens: the brand, a photo or pattern, and a big step counter. */
function SidePanel({ survey, step, total }: { survey: Survey; step: number; total: number }) {
  const photo = PHOTO[survey.slug];
  const label = step < 0 ? 'Welcome' : step >= total ? 'Done' : `${String(step + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  return (
    <aside className="hidden lg:flex relative overflow-hidden bg-brand text-white flex-col justify-end p-12 min-h-[calc(100vh-40px)] sticky top-0" aria-hidden>
      {photo ? (
        <>
          <motion.img initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }} src={`https://images.unsplash.com/photo-${photo[0]}?auto=format&fit=crop&w=1400&q=75`} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        </>
      ) : (
        <div className="absolute inset-0">
          {[0, 1, 2, 3].map(i => (
            <motion.span key={i} className="absolute rounded-full border border-white/20" style={{ width: 220 + i * 180, height: 220 + i * 180, left: '60%', top: '30%', x: '-50%', y: '-50%' }}
              animate={{ scale: [1, 1.06, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }} />
          ))}
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_60%_30%,rgba(255,255,255,0.18),transparent_70%)]" />
        </div>
      )}
      <div className="relative">
        <div className="flex items-center gap-3"><span className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur grid place-items-center"><Icon name={survey.logoIcon} /></span><span className="font-display text-xl font-bold">{survey.business}</span></div>
        <div className="mt-10 h-[1.1em] overflow-hidden font-display font-bold text-[96px] leading-none tracking-tight">
          <AnimatePresence mode="popLayout"><motion.div key={label} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>{label}</motion.div></AnimatePresence>
        </div>
        <p className="mt-6 text-2xl font-display leading-snug max-w-md">{survey.title}</p>
        <p className="mt-3 text-white/70 max-w-md">{survey.intro}</p>
        {photo && <p className="mt-8 text-[11px] text-white/50">Photo: @{photo[1]} / Unsplash</p>}
      </div>
    </aside>
  );
}

function QuestionInput({ q, value, onChange }: { q: Question; value: Answer | undefined; onChange: (v: Answer, auto?: boolean) => void }) {
  const [hover, setHover] = useState(0);

  if (q.type === 'stars') {
    const v = (value as number) ?? 0;
    const shown = hover || v;
    return (
      <div>
        <div className="flex justify-center gap-1 sm:gap-2" role="radiogroup" aria-label={q.title} onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map(n => (
            <button key={n} type="button" role="radio" aria-checked={v === n} aria-label={`${n} star${n > 1 ? 's' : ''}, ${STAR_LABELS[n - 1]}`}
              onMouseEnter={() => setHover(n)} onClick={() => onChange(n, true)} className="p-1.5 transition-transform hover:scale-110">
              <Star className={`w-10 h-10 sm:w-12 sm:h-12 ${n <= shown ? 'text-amber-400' : 'text-line'}`} fill="currentColor" strokeWidth={1} />
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-sm font-semibold text-ink-soft h-5">{shown ? STAR_LABELS[shown - 1] : ''}</p>
      </div>
    );
  }

  if (q.type === 'emoji') {
    const v = (value as number) ?? 0;
    return (
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2" role="radiogroup" aria-label={q.title}>
        {EMOJI.map((e, i) => (
          <button key={e} type="button" role="radio" aria-checked={v === i + 1} onClick={() => onChange(i + 1, true)}
            className={`rounded-2xl border py-3 flex flex-col items-center gap-1 transition ${v === i + 1 ? 'border-brand bg-brand-soft scale-105' : 'border-line hover:border-brand/40'}`}>
            <span className="text-3xl sm:text-4xl" aria-hidden>{e}</span>
            <span className="text-[10.5px] sm:text-xs text-ink-muted leading-tight text-center">{EMOJI_LABELS[i]}</span>
          </button>
        ))}
      </div>
    );
  }

  if (q.type === 'nps') {
    const v = value as number | undefined;
    return (
      <div>
        <div className="grid grid-cols-6 sm:grid-cols-11 gap-1.5" role="radiogroup" aria-label={q.title}>
          {Array.from({ length: 11 }, (_, n) => (
            <button key={n} type="button" role="radio" aria-checked={v === n} onClick={() => onChange(n, true)}
              className={`h-11 rounded-xl border font-semibold tabular-nums transition ${v === n ? 'bg-brand text-white border-brand' : 'border-line hover:border-brand/40'}`}>
              {n}
            </button>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-ink-muted"><span>Not likely</span><span>Very likely</span></div>
      </div>
    );
  }

  if (q.type === 'choice') {
    return (
      <div className="space-y-2" role="radiogroup" aria-label={q.title}>
        {q.options!.map(o => (
          <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(o, true)}
            className={`w-full text-left rounded-2xl border px-4 h-12 flex items-center justify-between font-medium transition ${value === o ? 'border-brand bg-brand-soft' : 'border-line hover:border-brand/40'}`}>
            {o}
            <span className={`w-5 h-5 rounded-full border-2 grid place-items-center ${value === o ? 'border-brand bg-brand' : 'border-line'}`}>
              {value === o && <span className="w-2 h-2 rounded-full bg-white" />}
            </span>
          </button>
        ))}
      </div>
    );
  }

  if (q.type === 'multi') {
    const list = (value as string[]) ?? [];
    return (
      <div className="grid sm:grid-cols-2 gap-2">
        {q.options!.map(o => {
          const on = list.includes(o);
          return (
            <button key={o} type="button" aria-pressed={on} onClick={() => onChange(on ? list.filter(x => x !== o) : [...list, o])}
              className={`text-left rounded-2xl border px-4 h-12 flex items-center gap-3 font-medium transition ${on ? 'border-brand bg-brand-soft' : 'border-line hover:border-brand/40'}`}>
              <span className={`w-5 h-5 rounded-md border-2 grid place-items-center shrink-0 ${on ? 'border-brand bg-brand text-white' : 'border-line'}`}>{on && <Check className="w-3.5 h-3.5" />}</span>
              {o}
            </button>
          );
        })}
      </div>
    );
  }

  if (q.type === 'yesno') {
    return (
      <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label={q.title}>
        {[{ v: true, l: 'Yes', e: '👍' }, { v: false, l: 'No', e: '👎' }].map(o => (
          <button key={o.l} type="button" role="radio" aria-checked={value === o.v} onClick={() => onChange(o.v, true)}
            className={`rounded-2xl border h-24 flex flex-col items-center justify-center gap-1 font-semibold text-lg transition ${value === o.v ? 'border-brand bg-brand-soft' : 'border-line hover:border-brand/40'}`}>
            <span className="text-2xl" aria-hidden>{o.e}</span>{o.l}
          </button>
        ))}
      </div>
    );
  }

  return (
    <textarea value={(value as string) ?? ''} onChange={e => onChange(e.target.value)} rows={5} maxLength={500} placeholder={q.placeholder}
      aria-label={q.title} className="w-full rounded-2xl border border-line bg-white px-4 py-3 text-[15px] outline-none focus:border-brand resize-none" />
  );
}
