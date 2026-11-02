import {
  Banknote,
  BookOpen,
  Bus,
  Copy,
  CupSoda,
  Gamepad2,
  Headphones,
  IceCreamCone,
  Landmark,
  NotebookPen,
  PiggyBank,
  Sandwich,
  Store,
  Tag,
  Users,
  Volleyball,
  type LucideProps,
} from 'lucide-react'
import type { VisualIcon as VisualIconName } from '../../content/types'

const ICONS = {
  bus: Bus,
  tag: Tag,
  piggy: PiggyBank,
  sandwich: Sandwich,
  book: BookOpen,
  ball: Volleyball,
  headphones: Headphones,
  banknote: Banknote,
  notebook: NotebookPen,
  copy: Copy,
  gamepad: Gamepad2,
  icecream: IceCreamCone,
  soda: CupSoda,
  users: Users,
  landmark: Landmark,
  store: Store,
} satisfies Record<VisualIconName, unknown>

export function VisualIcon({ name, ...props }: { name: VisualIconName } & LucideProps) {
  const Icon = ICONS[name]
  return <Icon aria-hidden="true" {...props} />
}
