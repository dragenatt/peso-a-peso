import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './FocusLayout.module.css'

interface FocusLayoutProps {
  closeTo: string
  closeLabel: string
  header: ReactNode
  children: ReactNode
}

/** Pantalla completa sin menú para lecciones y retos: solo lo necesario para concentrarse. */
export function FocusLayout({ closeTo, closeLabel, header, children }: FocusLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.topbar}>
        <Link to={closeTo} className={styles.close} aria-label={closeLabel} title={closeLabel}>
          <X aria-hidden="true" />
        </Link>
        <div className={styles.header}>{header}</div>
        <span aria-hidden="true" />
      </header>
      {children}
    </div>
  )
}

/** Columna de lectura más su barra de acciones. */
export function FocusFrame({ footer, children }: { footer: ReactNode; children: ReactNode }) {
  return (
    <>
      <main id="contenido" className={styles.main}>
        <div className={styles.column}>{children}</div>
      </main>
      {footer}
    </>
  )
}
