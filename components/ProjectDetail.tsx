'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/language';
import { PROJECTS } from '@/lib/projects';
import ContactButton from './ContactButton';

const ANIMO = "var(--font-animo600), 'Helvetica Neue', sans-serif";
const MONT = "var(--font-montserrat), 'Helvetica Neue', Helvetica, Arial, sans-serif";
const label: React.CSSProperties = { fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: '#7A7974' };
const columns: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))' };

export default function ProjectDetail({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[index];
  if (!p) return null;
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main style={{ background: '#090906', color: '#F4F3F1', fontFamily: MONT, minHeight: '100svh', padding: '0 clamp(16px,3vw,56px)' }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: 'clamp(14px,2.4svh,26px) 0' }}>
        <Link href="/" aria-label={t({ es: 'Laure — inicio', en: 'Laure — home' })} style={{ fontFamily: ANIMO, fontSize: 'clamp(22px,1.8vw,30px)', lineHeight: 1, letterSpacing: '-.05em', textTransform: 'uppercase' }}>
          Laure
        </Link>
        <ContactButton />
      </header>

      <Link href="/proyectos" style={{ ...label, display: 'inline-block', padding: '12px 0', marginTop: 'clamp(24px,6vh,64px)' }}>
        ← {t({ es: 'Todos los proyectos', en: 'All projects' })}
      </Link>

      <h1 style={{ margin: '12px 0 0', fontFamily: ANIMO, fontWeight: 400, textTransform: 'uppercase', fontSize: 'clamp(48px,11vw,190px)', lineHeight: 0.88, letterSpacing: '-.05em' }}>
        {p.name}
      </h1>

      <div style={{ ...columns, gap: 'clamp(24px,4vw,56px)', padding: 'clamp(28px,6vh,64px) 0' }}>
        <p style={{ margin: 0, maxWidth: '44ch', fontSize: 'clamp(17px,1.5vw,24px)', lineHeight: 1.35, letterSpacing: '-.02em' }}>{t(p.summary)}</p>
        <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 20, fontSize: 14, lineHeight: 1.5 }}>
          <div>
            <dt style={label}>{t({ es: 'Tipo', en: 'Type' })}</dt>
            <dd style={{ margin: '6px 0 0' }}>{t(p.context)}</dd>
          </div>
          <div>
            <dt style={label}>{t({ es: 'Período', en: 'Period' })}</dt>
            <dd style={{ margin: '6px 0 0' }}>{t(p.period)}</dd>
          </div>
          <div>
            <dt style={label}>Stack</dt>
            <dd style={{ margin: '8px 0 0', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {p.stack.map((s) => (
                <span key={s} style={{ padding: '6px 10px', border: '1px solid #26261F', fontSize: 12 }}>{s}</span>
              ))}
            </dd>
          </div>
          {p.url && (
            <div>
              <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', padding: '11px 16px', background: '#F4F3F1', color: '#111110', fontWeight: 600 }}>
                {t({ es: 'Visitar sitio', en: 'Visit site' })} ↗
              </a>
            </div>
          )}
        </dl>
      </div>

      <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#141411', overflow: 'hidden' }}>
        <Image src={p.img} alt={p.name} fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
      </div>

      <section style={{ padding: 'clamp(56px,10vh,120px) 0' }}>
        <h2 style={{ ...label, margin: '0 0 24px', fontWeight: 500 }}>{t({ es: 'Qué hice', en: 'What I did' })}</h2>
        <div style={{ ...columns, columnGap: 'clamp(24px,4vw,56px)' }}>
          {p.items.map((it, i) => (
            <div key={it.title.en} style={{ borderTop: '1px solid #1E1E1A', padding: '22px 0 34px' }}>
              <span style={{ fontSize: 12, color: '#7A7974' }}>{String(i + 1).padStart(2, '0')}</span>
              <h3 style={{ margin: '10px 0', fontFamily: ANIMO, fontWeight: 400, textTransform: 'uppercase', fontSize: 'clamp(22px,2vw,34px)', lineHeight: 1, letterSpacing: '-.04em' }}>{t(it.title)}</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#B9B8B3' }}>{t(it.text)}</p>
            </div>
          ))}
        </div>
      </section>

      {p.gallery && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 'clamp(56px,10vh,120px)' }}>
          {p.gallery.map((src, i) => (
            <div key={src} style={{ position: 'relative', aspectRatio: '2 / 1', background: '#141411' }}>
              <Image src={src} alt={`${p.name} — ${i + 2}`} fill sizes="100vw" style={{ objectFit: 'contain' }} />
            </div>
          ))}
        </div>
      )}

      <Link href={`/proyectos/${next.slug}`} style={{ display: 'block', borderTop: '1px solid #1E1E1A', padding: 'clamp(32px,6vh,64px) 0 clamp(56px,10vh,110px)' }}>
        <span style={label}>{t({ es: 'Siguiente proyecto', en: 'Next project' })}</span>
        <span style={{ display: 'block', marginTop: 12, fontFamily: ANIMO, textTransform: 'uppercase', fontSize: 'clamp(34px,6vw,104px)', lineHeight: 0.92, letterSpacing: '-.05em' }}>
          {next.name} →
        </span>
      </Link>
    </main>
  );
}
