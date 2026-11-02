import {
  ArrowLeftRight,
  ChartPie,
  Coins,
  Landmark,
  Percent,
  PiggyBank,
  Scale,
  ShoppingBasket,
  TrendingUp,
  TrendingUpDown,
  type LucideProps,
} from 'lucide-react'
import type { LessonIcon as LessonIconName } from '../content/types'

const ICONS = {
  coins: Coins,
  scale: Scale,
  arrows: ArrowLeftRight,
  piggy: PiggyBank,
  pie: ChartPie,
  bank: Landmark,
  percent: Percent,
  trend: TrendingUp,
  basket: ShoppingBasket,
  updown: TrendingUpDown,
} satisfies Record<LessonIconName, unknown>

export function LessonIcon({ name, ...props }: { name: LessonIconName } & LucideProps) {
  const Icon = ICONS[name]
  return <Icon aria-hidden="true" {...props} />
}
