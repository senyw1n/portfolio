import { useEffect, useRef } from 'react'
import { useT } from '../i18n'
import { useOpenCase, openCase, closeCase } from '../caseStore'

const pad = (n) => String(n).padStart(2, '0')

/* Окно кейса: обложка, задача → процесс → результат, экраны, ссылка на Figma и листание.
   Пустые поля в data.js просто не показываются. */
export default function CaseModal() {
  const t = useT()
  const i = useOpenCase()
  const panel = useRef()
  const list = t.work.projects
  const p = i === null ? null : list[i]
  const last = list.length - 1

  // Esc закрывает, ← / → листают; фокус переходит в окно
  useEffect(() => {
    if (i === null) return
    panel.current?.focus()
    panel.current?.scrollTo(0, 0)
    const onKey = (e) => {
      if (e.key === 'Escape') closeCase()
      else if (e.key === 'ArrowRight' && i < last) openCase(i + 1)
      else if (e.key === 'ArrowLeft' && i > 0) openCase(i - 1)
      else return
      e.stopPropagation()
    }
    addEventListener('keydown', onKey, true)
    return () => removeEventListener('keydown', onKey, true)
  }, [i, last])

  if (!p) return null
  const chips = [p.role, p.tools, p.year].filter(Boolean)
  const steps = [p.task, p.process, p.result]

  return (
    <div className="case-backdrop" onClick={closeCase}>
      <article
        className="case"
        key={i}
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        tabIndex={-1}
        data-scroll
        onClick={(e) => e.stopPropagation()}
      >
        <button className="case-close" onClick={closeCase} aria-label={t.work.close}>×</button>

        <header>
          <small>{pad(i + 1)} · {p.tag}</small>
          <h2>{p.title}</h2>
          <p className="lead">{p.desc}</p>
          {chips.length > 0 && <div className="chips">{chips.map((c) => <span key={c}>{c}</span>)}</div>}
        </header>

        {p.cover ? (
          <img className="case-cover" src={p.cover} alt={p.title} />
        ) : (
          <div className="case-cover blank" aria-hidden="true">
            <span className="num">{pad(i + 1)}</span>
            <b>{p.title}</b>
          </div>
        )}

        {steps.map((text, k) =>
          text ? (
            <section className="case-step" key={k}>
              <small>{pad(k + 1)} · {t.work.sections[k]}</small>
              <p>{text}</p>
            </section>
          ) : null
        )}

        {p.shots?.length > 0 && (
          <div className="case-shots">
            {p.shots.map((s) => (
              <figure key={s.src}>
                <img src={s.src} alt={s.caption || p.title} loading="lazy" />
                {s.caption && <figcaption>{s.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        <footer className="btns">
          <a className="btn go" href={p.url} target="_blank" rel="noopener">
            {t.work.open}
          </a>
          <button className="btn" onClick={() => openCase(i - 1)} disabled={i === 0}>{t.work.prev}</button>
          <button className="btn" onClick={() => openCase(i + 1)} disabled={i === last}>{t.work.next}</button>
        </footer>
      </article>
    </div>
  )
}
