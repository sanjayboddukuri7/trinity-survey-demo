import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Activity, ArrowLeft, ArrowRight, GraduationCap, LayoutGrid, Ticket, Utensils, ClipboardList, type LucideIcon } from 'lucide-react';
import { sampleResponses, type Response, type Survey } from './surveys';

export const TRINITY_URL = 'https://trinity-tech.vercel.app';
export const START_PROJECT_URL = `${TRINITY_URL}/project?category=${encodeURIComponent('Feedback / Survey Form')}`;
export const trinityWhatsapp = (about: string) =>
  `https://wa.me/917075452718?text=${encodeURIComponent(`Hi Trinity Tech, I saw ${about} in Trinity Survey (Prototype) and would like a feedback form for my business.`)}`;

const ICONS: Record<string, LucideIcon> = { utensils: Utensils, ticket: Ticket, graduation: GraduationCap, activity: Activity };
export function Icon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  const I = ICONS[name] ?? ClipboardList;
  return <I className={className} aria-hidden />;
}

/* ---------- routing: "#/restaurant/results" -> ["restaurant", "results"] ---------- */

const parse = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
export function useRoute(): string[] {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 16, behavior: reduce ? 'auto' : 'smooth' });
}

export function useTheme(t: Survey['theme'] | null) {
  useLayoutEffect(() => {
    if (!t) return;
    const vars: Record<string, string> = { brand: t.brand, 'brand-dark': t.brandDark, 'brand-soft': t.brandSoft, paper: t.paper };
    const root = document.documentElement.style;
    Object.entries(vars).forEach(([k, v]) => root.setProperty(`--${k}`, v));
    return () => Object.keys(vars).forEach(k => root.removeProperty(`--${k}`));
  }, [t]);
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/* ---------- responses (browser only) ---------- */

const KEY = (slug: string) => `trinity-survey-demo:${slug}:responses`;

export function loadOwn(slug: string): Response[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY(slug)) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveResponse(slug: string, r: Response) {
  try {
    localStorage.setItem(KEY(slug), JSON.stringify([r, ...loadOwn(slug)]));
  } catch { /* ignore */ }
}

export function clearOwn(slug: string) {
  try {
    localStorage.removeItem(KEY(slug));
  } catch { /* ignore */ }
}

/** The visitor's own replies first, then the sample replies. */
export function allResponses(s: Survey): Response[] {
  return [...loadOwn(s.slug), ...sampleResponses(s)].sort((a, b) => (a.at < b.at ? 1 : -1));
}

/* ---------- Trinity prototype chrome ---------- */

export function PrototypeBar({ label, index, total, prev, next, results }: {
  label: string; index: number; total: number; prev?: Survey; next?: Survey; results?: boolean;
}) {
  const to = (s: Survey) => `#/${s.slug}${results ? '/results' : ''}`;
  return (
    <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
      <div className="wrap py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <a href="#/" className="inline-flex items-center gap-1.5 font-semibold hover:underline underline-offset-2">
          <LayoutGrid className="w-3.5 h-3.5" /> All surveys
        </a>
        <span className="flex items-center gap-2">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Model {index + 1} of {total}: <b>{label}</b></span>
        </span>
        <span className="flex items-center gap-3 font-semibold">
          {prev && <a href={to(prev)} className="inline-flex items-center gap-1 hover:underline underline-offset-2"><ArrowLeft className="w-3.5 h-3.5" /> Prev</a>}
          {next && <a href={to(next)} className="inline-flex items-center gap-1 hover:underline underline-offset-2">Next <ArrowRight className="w-3.5 h-3.5" /></a>}
        </span>
      </div>
    </div>
  );
}

export function TrinityLogo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#/" className="flex items-center gap-2.5">
      <img src="/mark.png" alt="" className="w-10 h-8 object-contain drop-shadow-[0_0_10px_rgba(232,163,61,0.45)]" />
      <span className="leading-none">
        <span className={`block font-brand font-bold tracking-[0.12em] text-[15px] ${dark ? 'text-white' : 'text-ink'}`}>
          TRINITY SURVEY <span className="font-sans tracking-normal text-gold-dark text-[13px]">(Prototype)</span>
        </span>
        <span className={`block text-[11px] mt-1 ${dark ? 'text-white/50' : 'text-ink-muted'}`}>by Trinity Tech</span>
      </span>
    </a>
  );
}

export function TrinityCredit({ dark = false }: { dark?: boolean }) {
  return (
    <a href={TRINITY_URL} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 text-xs ${dark ? 'text-white/60' : 'text-ink-muted'}`}>
      <img src="/mark.png" alt="" className="w-6 h-5 object-contain" />
      <span className={`font-brand tracking-[0.14em] ${dark ? 'text-white' : 'text-ink'}`}>TRINITY TECH</span>
      <span>· Build. Innovate. Transform.</span>
    </a>
  );
}
