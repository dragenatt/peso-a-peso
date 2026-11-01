import { Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useProgress } from '../features/progress/progressContext'
import { MAX_NAME_LENGTH } from '../features/progress/state'
import { Button } from '../ui/Button'
import { Callout } from '../ui/Callout'
import { Dialog } from '../ui/Dialog'
import styles from './ProfileDialog.module.css'

export function ProfileDialog({ onClose }: { onClose: () => void }) {
  const { progress, dispatch } = useProgress()
  const [name, setName] = useState(progress.profile.name ?? '')
  const [confirming, setConfirming] = useState(false)
  const [status, setStatus] = useState<string | null>(null)

  const save = (event: FormEvent) => {
    event.preventDefault()
    dispatch({ type: 'profileUpdated', name })
    setStatus(name.trim() ? 'Listo: guardamos tu nombre.' : 'Listo: quitamos tu nombre.')
  }

  const reset = () => {
    dispatch({ type: 'progressReset' })
    setName('')
    setConfirming(false)
    setStatus('Borramos tu progreso de este dispositivo.')
  }

  return (
    <Dialog title="Tu perfil" onClose={onClose}>
      <form className={styles.section} onSubmit={save}>
        <label htmlFor="nombre" className={styles.label}>
          ¿Cómo te llamas? <span className={styles.optional}>(opcional)</span>
        </label>
        <div className={styles.row}>
          <input
            id="nombre"
            className={styles.input}
            value={name}
            maxLength={MAX_NAME_LENGTH}
            autoComplete="given-name"
            onChange={(event) => setName(event.target.value)}
            aria-describedby="nombre-nota"
          />
          <Button type="submit" variant="secondary">
            Guardar
          </Button>
        </div>
        <p id="nombre-nota" className={styles.note}>
          Solo lo usamos para saludarte. Se guarda en este dispositivo y en ningún otro lugar.
        </p>
      </form>

      <section className={styles.section} aria-labelledby="progreso-titulo">
        <h3 id="progreso-titulo" className={styles.label}>
          Tu progreso
        </h3>
        <p className={styles.note}>
          Se guarda en este navegador, sin cuenta. Si usas una computadora compartida, bórralo al terminar.
        </p>
        {confirming ? (
          <div className={styles.confirm}>
            <p>¿Borrar tus lecciones y retos de este dispositivo? No se puede deshacer.</p>
            <div className={styles.row}>
              <Button variant="primary" className={styles.danger} onClick={reset}>
                Sí, borrar mi progreso
              </Button>
              <Button variant="quiet" onClick={() => setConfirming(false)}>
                Cancelar
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <Button variant="secondary" icon={<Trash2 aria-hidden="true" />} onClick={() => setConfirming(true)}>
              Borrar mi progreso
            </Button>
          </div>
        )}
      </section>

      <div aria-live="polite">{status && <Callout tone="ok" title={status} />}</div>
    </Dialog>
  )
}
