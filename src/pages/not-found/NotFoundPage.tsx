import { pageTitle } from '../../config/app'
import { ButtonLink } from '../../ui/Button'
import styles from './NotFound.module.css'

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <title>{pageTitle('Página no encontrada')}</title>
      <h1 className={styles.title}>No encontramos esta página</h1>
      <p className={styles.text}>Revisa el enlace o vuelve al inicio para seguir con tus lecciones.</p>
      <ButtonLink to="/">Ir al inicio</ButtonLink>
    </div>
  )
}
