import type { Visual } from '../../content/types'
import { BarsVisualView } from './BarsVisualView'
import { BillVisualView } from './BillVisualView'
import { FlowVisualView } from './FlowVisualView'
import { GroupsVisualView } from './GroupsVisualView'
import { RangeVisualView } from './RangeVisualView'

/** Elige la gráfica según el contenido, como ActivityRenderer con las actividades. */
export function VisualView({ visual }: { visual: Visual }) {
  switch (visual.type) {
    case 'groups':
      return <GroupsVisualView visual={visual} />
    case 'flow':
      return <FlowVisualView visual={visual} />
    case 'bars':
      return <BarsVisualView visual={visual} />
    case 'bill':
      return <BillVisualView visual={visual} />
    case 'range':
      return <RangeVisualView visual={visual} />
  }
}
