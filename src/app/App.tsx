import { RouterProvider } from 'react-router/dom'
import { ProgressProvider } from '../features/progress/ProgressProvider'
import { browserStorage, createStorageStore } from '../features/progress/store'
import { router } from './router'

const progressStore = createStorageStore(browserStorage)

export function App() {
  return (
    <ProgressProvider store={progressStore}>
      <RouterProvider router={router} />
    </ProgressProvider>
  )
}
