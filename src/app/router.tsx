import { createBrowserRouter } from 'react-router'
import { ChallengePage } from '../pages/challenge/ChallengePage'
import { HomePage } from '../pages/home/HomePage'
import { LearnPage } from '../pages/learn/LearnPage'
import { LessonPage } from '../pages/lesson/LessonPage'
import { NotFoundPage } from '../pages/not-found/NotFoundPage'
import { PracticePage } from '../pages/practice/PracticePage'
import { AppShell } from './AppShell'
import { RootLayout } from './RootLayout'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        // Secciones con menú
        element: <AppShell />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'aprender', element: <LearnPage /> },
          { path: 'practicar', element: <PracticePage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      // Lecciones y retos: pantalla completa, sin menú, para concentrarse
      { path: 'aprender/:lessonId', element: <LessonPage /> },
      { path: 'practicar/:challengeId', element: <ChallengePage /> },
    ],
  },
])
