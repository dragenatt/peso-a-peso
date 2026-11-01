import type { ActivityConfig } from '../../content/types'
import { BarterActivityView } from './barter/BarterActivityView'
import { BudgetActivityView } from './budget/BudgetActivityView'
import { LedgerActivityView } from './ledger/LedgerActivityView'
import { SavingsGoalActivityView } from './savings/SavingsGoalActivityView'
import { SortActivityView } from './sort/SortActivityView'
import type { ActivityOutcome } from './types'

interface ActivityRendererProps {
  config: ActivityConfig
  revealed: boolean
  onOutcome: (outcome: ActivityOutcome) => void
}

/** Elige la actividad según el contenido de la lección. */
export function ActivityRenderer({ config, revealed, onOutcome }: ActivityRendererProps) {
  switch (config.type) {
    case 'barter':
      return <BarterActivityView config={config} revealed={revealed} onOutcome={onOutcome} />
    case 'sort':
      return <SortActivityView config={config} revealed={revealed} onOutcome={onOutcome} />
    case 'ledger':
      return <LedgerActivityView config={config} revealed={revealed} onOutcome={onOutcome} />
    case 'savings-goal':
      return <SavingsGoalActivityView config={config} revealed={revealed} onOutcome={onOutcome} />
    case 'budget':
      return <BudgetActivityView config={config} revealed={revealed} onOutcome={onOutcome} />
  }
}
