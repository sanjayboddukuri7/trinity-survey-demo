import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BarChart3, ClipboardCheck, FileSpreadsheet, Lightbulb, MessageCircle, QrCode, ShieldCheck, Smartphone,
  Star, ThumbsUp, TrendingUp,
} from 'lucide-react';
import { SURVEYS, type Survey } from './surveys';
import { Icon, Reveal, START_PROJECT_URL, TrinityCredit, TrinityLogo, scrollToId, trinityWhatsapp } from './shared';

const WHY = [
  { icon: Lightbulb, t: 'Know what customers think', d: 'Find out what they love and what annoys them, in their own words.' },
  { icon: TrendingUp, t: 'Fix problems early', d: 'Spot slow service or a weak course module before it costs you customers.' },
  { icon: ThumbsUp, t: 'Get more good reviews', d: 'Happy customers can be sent on to Google reviews; unhappy ones reach you first.' },
  { icon: BarChart3, t: 'Decide with numbers', d: 'Ratings and charts instead of guesses: what to change, add or drop.' },
];

export function Home() {
  useEffect(() => {
    document.title = 'Trinity Survey (Prototype) — feedback & survey forms by Trinity Tech';
  }, []);
  return (
    <div className="bg-night text-white">
      <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
        <div className="wrap py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Sample feedback and survey forms by Trinity Tech. The businesses and replies are made up.</span>
        </div>
      </div>
      <header className="wrap h-16 flex items-center justify-between gap-4">
        <TrinityLogo dark />
        <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold hidden sm:inline-flex h-10">Get your feedback form <ArrowUpRight className="w-4 h-4" /></a>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_20%,rgba(232,163,61,0.18),transparent_70%)]" />
        <div className="wrap relative pt-10 sm:pt-16 pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          <div>
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">What is a feedback or survey form?</span>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mt-5 font-serif text-[42px] sm:text-[60px] leading-[1.05] font-bold">
              Ask your customers.<br />
              <span className="bg-gradient-to-r from-[#e8a33d] to-[#f6d28a] bg-clip-text text-transparent">See the answers live.</span>
            </motion.h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              A feedback form is a <b className="text-white">short set of questions your customers answer on their phone</b>, by scanning a QR code
              or tapping a link. You, the owner, get every reply in one dashboard with charts, comments and a download.
            </p>
            <p className="mt-3 text-white/60 max-w-xl">
              Try the <b className="text-white">{SURVEYS.length} sample forms</b> below as a customer, then open the owner results to see your reply
              counted. Owner PIN for this prototype: <b className="text-white tracking-widest">2026</b>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId('models')} className="btn-gold">See the {SURVEYS.length} forms <ArrowDown className="w-4 h-4" /></button>
              <a href={trinityWhatsapp('the feedback forms')} target="_blank" rel="noreferrer" className="btn bg-white/10 text-white hover:bg-white/15">
                <MessageCircle className="w-4 h-4" /> Ask Trinity Tech
              </a>
            </div>
          </div>
          <FlowArt />
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-ink py-20 sm:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold">Why businesses use feedback forms</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.06}>
                <div className="h-full card p-6">
                  <span className="w-10 h-10 rounded-xl bg-gold-soft text-gold-dark grid place-items-center"><w.icon className="w-5 h-5" /></span>
                  <h3 className="mt-4 font-semibold">{w.t}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="models" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">Form models</span>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-4">Try one as a customer.</h2>
            <p className="mt-4 text-white/60 text-lg">Each form has its owner dashboard. Your form gets your questions, brand colours and logo.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {SURVEYS.map((s, i) => <ModelCard key={s.slug} survey={s} index={i} />)}
          </div>
          <Reveal className="mt-6">
            <a href={START_PROJECT_URL} target="_blank" rel="noreferrer"
              className="group flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-white/20 p-6 hover:border-gold transition-colors">
              <div>
                <div className="font-serif text-xl font-bold">Need different questions?</div>
                <p className="text-sm text-white/60 mt-1">Patient feedback, hotel stay, employee survey, parent feedback, market research… we design it.</p>
              </div>
              <span className="text-sm font-semibold text-gold-light group-hover:underline inline-flex items-center gap-1">Start a project <ArrowUpRight className="w-4 h-4" /></span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-ink py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-bold">Every form includes</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: Smartphone, t: 'One question at a time', d: 'Big buttons, progress bar, done in a minute on any phone.' },
              { icon: Star, t: 'Ratings & choices', d: 'Stars, emoji, 0–10, multiple choice, yes / no and comments.' },
              { icon: ClipboardCheck, t: 'Required-answer checks', d: 'No half-empty replies on the questions that matter.' },
              { icon: QrCode, t: 'QR code', d: 'Print it on tables, bills, posters or certificates.' },
              { icon: BarChart3, t: 'Owner dashboard', d: 'Charts for every question, recommend score and replies per day.' },
              { icon: FileSpreadsheet, t: 'Export to Excel', d: 'Download all replies as a CSV file in one click.' },
              { icon: ShieldCheck, t: 'PIN-protected results', d: 'Only you see the replies.' },
              { icon: MessageCircle, t: 'WhatsApp friendly', d: 'Share the link in groups, broadcasts and status.' },
            ].map(x => (
              <div key={x.t} className="card p-5">
                <x.icon className="w-5 h-5 text-gold-dark" />
                <h3 className="mt-3 font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-ink-soft">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <Reveal>
            <div className="rounded-[36px] bg-gradient-to-br from-[#26211A] to-night border border-white/10 px-6 py-14 sm:p-16 text-center">
              <ClipboardCheck className="w-10 h-10 mx-auto text-gold" />
              <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-5">Want to hear from your customers?</h2>
              <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">Trinity Tech builds your branded feedback form, QR code and owner dashboard.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold">Start a project <ArrowRight className="w-4 h-4" /></a>
                <a href={trinityWhatsapp('the feedback forms')} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p><b className="text-white">Trinity Survey (Prototype)</b> is a prototype by Trinity Tech. Businesses and replies are made up.</p>
          <TrinityCredit dark />
        </div>
      </footer>
    </div>
  );
}

function ModelCard({ survey, index }: { survey: Survey; index: number }) {
  const b = `rgb(${survey.theme.brand})`;
  return (
    <Reveal delay={(index % 2) * 0.06} className="h-full">
      <div className="h-full rounded-3xl bg-white text-ink overflow-hidden flex flex-col shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
        <div className="p-6 flex items-start gap-4" style={{ background: `rgb(${survey.theme.brandSoft})` }}>
          <span className="w-12 h-12 rounded-2xl grid place-items-center text-white shrink-0" style={{ background: b }}><Icon name={survey.logoIcon} className="w-6 h-6" /></span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: `rgb(${survey.theme.brandDark})` }}>Model {index + 1} · {survey.kind}</div>
            <div className="mt-1 font-display text-xl font-bold">{survey.title}</div>
            <div className="text-sm text-ink-soft">{survey.business}</div>
          </div>
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <dl className="space-y-1.5 text-sm flex-1">
            <div><dt className="inline font-semibold">Used by: </dt><dd className="inline text-ink-soft">{survey.usedFor}</dd></div>
            <div><dt className="inline font-semibold">Shared via: </dt><dd className="inline text-ink-soft">{survey.shareVia}</dd></div>
            <div><dt className="inline font-semibold">Questions: </dt><dd className="inline text-ink-soft">{survey.questions.length} · about {survey.minutes} min</dd></div>
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={`#/${survey.slug}`} className="btn text-white h-10" style={{ background: b }}>Fill the form <ArrowRight className="w-4 h-4" /></a>
            <a href={`#/${survey.slug}/results`} className="btn-ghost h-10"><BarChart3 className="w-4 h-4" /> Owner results</a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/** Customer scans a QR -> answers on the phone -> owner sees the dashboard. */
function FlowArt() {
  return (
    <div className="relative mx-auto w-full max-w-md h-[420px]" aria-label="A customer scans a QR code, rates their visit on their phone, and the reply appears in the owner's dashboard.">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="absolute left-0 top-6 w-[210px] rounded-[32px] bg-[#0b0b0b] p-2.5 shadow-[0_30px_70px_-20px_rgba(232,163,61,0.45)]">
        <div className="rounded-[24px] bg-white text-ink p-4">
          <div className="flex items-center gap-2 text-xs font-bold"><span className="w-6 h-6 rounded-lg bg-[#C24E1E] text-white grid place-items-center"><Icon name="utensils" className="w-3.5 h-3.5" /></span>Spice Route Kitchen</div>
          <div className="mt-3 h-1 rounded-full bg-black/5"><div className="h-full w-1/3 rounded-full bg-[#C24E1E]" /></div>
          <div className="mt-4 font-display font-bold leading-snug">How did the food taste?</div>
          <div className="mt-3 flex gap-1">{[1, 2, 3, 4, 5].map(n => <Star key={n} className={`w-6 h-6 ${n <= 4 ? 'text-amber-400' : 'text-[#E7E0D3]'}`} fill="currentColor" strokeWidth={1} />)}</div>
          <div className="mt-1 text-xs text-ink-muted">Good</div>
          <div className="mt-5 h-9 rounded-full bg-[#C24E1E] text-white text-xs font-bold grid place-items-center">Next</div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }}
        className="absolute left-[150px] top-0 w-16 h-16 rounded-2xl bg-white grid place-items-center shadow-soft">
        <QrCode className="w-10 h-10 text-ink" />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
        className="absolute right-0 bottom-0 w-[250px] rounded-3xl bg-white text-ink p-5 shadow-soft">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Owner dashboard</div>
        <div className="mt-2 flex items-end gap-4">
          <div><div className="font-display text-3xl font-bold">4.3</div><div className="text-[11px] text-ink-muted">avg rating</div></div>
          <div><div className="font-display text-3xl font-bold">+52</div><div className="text-[11px] text-ink-muted">recommend</div></div>
        </div>
        <div className="mt-3 space-y-1.5">
          {[86, 64, 41].map((w, i) => <div key={i} className="h-2 rounded-full bg-black/5"><div className="h-full rounded-full bg-[#C24E1E]" style={{ width: `${w}%`, opacity: 1 - i * 0.2 }} /></div>)}
        </div>
        <div className="mt-3 rounded-xl bg-[#F7F4EE] px-3 py-2 text-xs">“Biryani was amazing!” · <span className="text-ink-muted">just now</span></div>
      </motion.div>
    </div>
  );
}
