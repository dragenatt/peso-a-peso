import { Check, Wallet } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { BarterActivity } from '../../../content/types'
import { tryTrade, type Trader } from '../../../lib/barter'
import { formatMoney } from '../../../lib/money'
import { Button } from '../../../ui/Button'
import { Callout } from '../../../ui/Callout'
import type { ActivityOutcome, ActivityProps, Note } from '../types'
import styles from './BarterActivityView.module.css'

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export function BarterActivityView({ config, onOutcome }: ActivityProps<BarterActivity>) {
  const [holding, setHolding] = useState(config.start)
  const [traded, setTraded] = useState<string[]>([])
  const [asked, setAsked] = useState<string[]>([])
  const [fails, setFails] = useState(0)
  const [message, setMessage] = useState<Note | null>(null)
  const [shaking, setShaking] = useState<string | null>(null)
  const [paid, setPaid] = useState(false)

  const name = (item: string) => config.items[item] ?? item
  const solved = holding === config.goal
  const seller = config.traders.find((t) => t.has === config.goal)
  const trades = traded.length

  const offer = (trader: Trader) => {
    if (solved || traded.includes(trader.id)) return
    const result = tryTrade(holding, trader)
    setAsked((current) => (current.includes(trader.id) ? current : [...current, trader.id]))
    if (result.ok) {
      setHolding(result.receive)
      setTraded((current) => [...current, trader.id])
      setMessage({
        tone: 'ok',
        text:
          result.receive === config.goal
            ? `${trader.name} aceptó. Conseguiste ${name(config.goal)}.`
            : `${trader.name} aceptó el cambio. Ahora tienes ${name(result.receive)}.`,
      })
    } else {
      setFails((n) => n + 1)
      setShaking(trader.id)
      setMessage({ tone: 'warn', text: `${trader.name} no quiere ${name(holding)}: busca ${name(result.wants)}.` })
    }
  }

  const goalName = config.items[config.goal] ?? config.goal
  const outcome = useMemo<ActivityOutcome>(
    () => ({
      ready: solved && paid,
      hint: solved ? 'Ahora paga con dinero para comparar.' : `Consigue ${goalName} para ver el resultado.`,
      headline: `Con trueque necesitaste ${plural(trades, 'intercambio', 'intercambios')}${
        fails > 0 ? ` y ${plural(fails, 'intento', 'intentos')} sin trato` : ''
      }. Con dinero bastó un pago.`,
      notes: [
        fails > 0
          ? {
              tone: 'info',
              text: 'Cada intento sin trato fue tiempo perdido buscando a la persona correcta. Con dinero no hace falta que alguien quiera tus cosas.',
            }
          : {
              tone: 'ok',
              text: `Encontraste la cadena sin intentos fallidos, pero aun así dependiste de ${
                trades === 1 ? 'otra persona' : `${trades} personas distintas`
              }.`,
            },
      ],
    }),
    [solved, paid, trades, fails, goalName],
  )

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  return (
    <div className={styles.barter}>
      <div className={styles.status}>
        <p className={styles.holding}>
          Tienes{' '}
          <strong key={holding} className={styles.chip}>
            {name(holding)}
          </strong>
        </p>
        <p className={styles.goal}>
          Quieres <strong>{name(config.goal)}</strong>
        </p>
      </div>

      <ul className={styles.traders}>
        {config.traders.map((trader) => {
          const done = traded.includes(trader.id)
          const knows = asked.includes(trader.id)
          return (
            <li key={trader.id}>
              <button
                type="button"
                className={`${styles.trader} ${done ? styles.done : ''} ${shaking === trader.id ? styles.shake : ''}`}
                onClick={() => offer(trader)}
                onAnimationEnd={() => setShaking(null)}
                disabled={done || solved}
                aria-label={`Proponer un cambio a ${trader.name}. Tiene ${name(trader.has)}.${
                  knows ? ` Busca ${name(trader.wants)}.` : ''
                }${done ? ' Ya cambiaron.' : ''}`}
              >
                <span className={styles.avatar} aria-hidden="true">
                  {trader.name.charAt(0)}
                </span>
                <span className={styles.name}>{trader.name}</span>
                <span className={styles.line}>
                  Tiene <strong>{name(trader.has)}</strong>
                </span>
                <span className={styles.line}>
                  Busca {knows ? <strong>{name(trader.wants)}</strong> : <span className={styles.unknown}>¿?</span>}
                </span>
                {done && (
                  <span className={styles.doneTag}>
                    <Check aria-hidden="true" /> Cambio hecho
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>

      <div aria-live="polite">{message && <Callout tone={message.tone}>{message.text}</Callout>}</div>

      {solved && (
        <div className={styles.money}>
          {paid ? (
            <Callout tone="info" title="Con dinero: un solo paso">
              <p>
                Le pagas {formatMoney(config.price)} a {seller?.name} y te da {name(config.goal)}. Nadie tuvo que querer
                tus {name(config.start)}.
              </p>
            </Callout>
          ) : (
            <Button variant="secondary" icon={<Wallet aria-hidden="true" />} onClick={() => setPaid(true)}>
              Ahora consíguelos con dinero
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
