import type { GroupsVisual } from '../../content/types'
import { VisualIcon } from './VisualIcon'
import styles from './visuals.module.css'

/** Tarjetas de ejemplos con ícono: en fila en pantallas anchas y apiladas en teléfono. */
export function GroupsVisualView({ visual }: { visual: GroupsVisual }) {
  const description = visual.groups.map((group) => `${group.label}: ${group.items.map((i) => i.label).join(', ')}`).join('. ')

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>{visual.title}</figcaption>
      <ul className={styles.groups} aria-hidden="true">
        {visual.groups.map((group) => (
          <li key={group.label} className={styles.group}>
            <p className={styles.groupLabel}>{group.label}</p>
            <ul className={styles.groupItems}>
              {group.items.map((item) => (
                <li key={item.label} className={styles.groupItem}>
                  <span className={styles.icon}>
                    <VisualIcon name={item.icon} />
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="visually-hidden">{description}.</p>
    </figure>
  )
}
