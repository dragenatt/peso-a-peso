import { pageTitle } from '../../config/app'
import { ButtonLink } from '../../ui/Button'
import styles from './NotFound.module.css'

interface MissingContentProps {
  title: string
  backTo: string
  backLabel: string
}

/** Mensaje para rutas que no existen: dice qué pasó y a dónde ir. */
export function MissingContent({ title, backTo, backLabel }: MissingContentProps) {
  return (
    <main id="contenido" className={styles.missing}>
      <title>{pageTitle(title)}</title>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>Puede que el enlace esté incompleto o que esta parte aún esté en preparación.</p>
      <ButtonLink to={backTo}>{backLabel}</ButtonLink>
    </main>
  )
}
