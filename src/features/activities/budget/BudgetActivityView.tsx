import { useEffect, useMemo, useState } from 'react'
import type { BudgetActivity } from '../../../content/types'
import { evaluateBudget } from '../../../lib/budget'
import type { ActivityOutcome, ActivityProps } from '../types'
import { BudgetSimulator } from './BudgetSimulator'
import { budgetHeadline, describeFinding } from './messages'

export function BudgetActivityView({ config, onOutcome }: ActivityProps<BudgetActivity>) {
  const [allocation, setAllocation] = useState(config.initial)

  const outcome = useMemo<ActivityOutcome>(() => {
    const evaluation = evaluateBudget(config.scenario, allocation)
    return {
      ready: evaluation.allocated > 0,
      hint: 'Reparte tu dinero para ver el resultado.',
      headline: budgetHeadline(config.scenario, evaluation),
      notes: evaluation.findings.map((finding) => describeFinding(finding, config.scenario)),
    }
  }, [config.scenario, allocation])

  useEffect(() => onOutcome(outcome), [outcome, onOutcome])

  return <BudgetSimulator scenario={config.scenario} allocation={allocation} onChange={setAllocation} />
}
