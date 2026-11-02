import { Info } from 'lucide-react'
import type { DataNotes as StepDataNotes } from '../../../content/types'
import styles from './steps.module.css'

/** Al pie del paso: el aviso de las cifras de ejemplo y la fuente oficial de las cifras reales. */
export function DataNotes({ sources = [], fictional }: StepDataNotes) {
  if (sources.length === 0 && !fictional) return null

  return (
    <aside className={styles.dataNotes} aria-label="De dónde salen las cifras">
      {fictional && (
        <p className={styles.fictional}>
          <Info aria-hidden="true" />
          <span>{fictional}</span>
        </p>
      )}
      {sources.length > 0 && (
        <div>
          <p className={styles.sourcesTitle}>{sources.length === 1 ? 'Fuente' : 'Fuentes'}</p>
          <ul className={styles.sources}>
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.label}
                  <span className="visually-hidden"> (se abre en otra pestaña)</span>
                </a>
                , {source.date}.
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  )
}
