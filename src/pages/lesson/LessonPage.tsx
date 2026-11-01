import { useParams } from 'react-router'
import { findLesson } from '../../content/curriculum'
import { LessonPlayer } from '../../features/lesson/LessonPlayer'
import { MissingContent } from '../not-found/MissingContent'

export function LessonPage() {
  const { lessonId = '' } = useParams()
  const location = findLesson(lessonId)
  if (!location) {
    return <MissingContent title="Esta lección no existe (todavía)" backTo="/aprender" backLabel="Ver las lecciones" />
  }
  // La clave reinicia el reproductor al pasar a otra lección.
  return <LessonPlayer key={location.lesson.id} location={location} />
}
